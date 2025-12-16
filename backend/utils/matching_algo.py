import pandas as pd
import re
import argparse
import json
import sys
import os
import time
import openai
import googlemaps
from dotenv import load_dotenv
from pathlib import Path


# script_dir = os.path.dirname(os.path.abspath(__file__)).parent
env_path = os.path.join(Path(__file__).resolve().parent.parent, '.env')
load_dotenv(dotenv_path=env_path)


# Configure l'analyse des arguments de ligne de commande
parser = argparse.ArgumentParser(description="Argument parser")
parser.add_argument("agentsFile")  # Chemin vers le fichier JSON contenant les agents
parser.add_argument("mission")     # Détails de la mission au format JSON
args = parser.parse_args()

# Chargement des données de communes françaises (nom, département, région)
# communes = pd.read_csv(os.path.join("utils", 'communes-francaises.csv'))
# communes_dict = {
#     row['Commune'].lower().strip().replace(" ", "-"): (row['Département'], row['Région'])
#     for _, row in communes.iterrows()
# }

def calculateScore():
    """
    Fonction principale pour évaluer la compatibilité de chaque agent avec la mission.
    Elle retourne une liste d'agents avec un champ "Tenex score" mis à jour.
    """
    mission = {
    "job_id": "IT223",
    "title": "Windows Server Configuration",
    "location": "Toulouse",
    "required_skills": ["windows server", "active directory", "networking"],
    "optional_skills": ["powershell scripting", "vpn setup"],
    "priority_level": "medium",
    "duration": "2d",
    "start_time": "2025-04-15T09:00:00",
    "description": "Configure a Windows Server with Active Directory, ensure network connectivity, and optionally set up VPN and PowerShell scripts.",
    "remote_possible": True
}
    # mission = json.loads(args.mission)  # Parse la mission depuis les arguments
    agentsFile = args.agentsFile
    # dep_mission, region_mission = getDepartementRegion(mission['location'])  # Département et région de la mission
    
    
    # Chargement des agents depuis le fichier JSON
    with open(agentsFile, 'r', encoding='utf-8') as f:
        agents = json.load(f)
    print(f"Mission location: {mission['location']}")
    for agent in agents:
        score_location = calculateScoreLocation(agent['city'], mission['location'])
        if score_location != 0:
            
            missionRequirements = {
                "title": mission["title"],
                "description": mission["description"],
                "required_skills": mission["required_skills"],
                "optional_skills": mission["optional_skills"]
            }
            agentSkills = {
                "tkSkills": agent.get("tkSkills", []),
                "tkComputerSkills": agent.get("tkComputerSkills", []),
                "internalNotes": agent.get("internalNotes", [])
            }
            score_skills = calculateScoreSkills(agentSkills, missionRequirements)  # Score de compatibilité sur les compétences
            print(f"Score for skills: {score_skills}")
            print(f"Score for location: {score_location}")
            agent.update({"Tenex score": score_skills + score_location})  # Score final

    return agents


def calculateScoreLocation(ville_agent, ville_mission):
    """
    Calcule le score de compatibilité géographique entre la ville de l'agent et la mission.
    """

    gmaps = googlemaps.Client(key=os.getenv("MAPS_API_KEY"))
    if ville_agent == "" or ville_mission == "":
        return 0

    result = gmaps.distance_matrix(origins=ville_agent,
                                    destinations=ville_mission,
                                    mode="driving")  
    
    print(result)
    if result['rows'][0]['elements'][0]['status'] != 'OK':
        print(ville_agent)
        print("Error in distance matrix API:", result['rows'][0]['elements'][0]['status'])
        return 0
    distance = float(result['rows'][0]['elements'][0]['distance']['text'].split()[0].replace(",", ""))
    if distance > 100:
        return 0
    print(f"Distance between {ville_agent} and {ville_mission}: {distance} km")
    return int((100 - distance) / 4) 
    



def calculateScoreSkills(agent, mission):
    """
    Utilise l'API OpenAI pour évaluer la compatibilité des compétences entre un agent et une mission.
    Retourne un score entre 0 et 50.
    """

    client = openai.OpenAI(api_key=os.getenv("GPT_API_KEY"))  
    
    prompt = f"""Given the mission and agent JSON below, return only a numeric compatibility score (out of 50) based solely on skill match. Consider the agent's `tkSkills`, `tkComputerSkills`, and `internalNotes` when comparing to the mission's `title`, `required_skills` and `optional_skills`. If the fields are null or empty, return a low score. Your response must be only the score and nothing else.

mission = {mission}

agent = {agent}"""
    
    # Envoi de la requête à OpenAI
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a helpful assistant that returns only a numeric score."},
            {"role": "user", "content": prompt}
        ],
        temperature=0
    )
    

    # Récupération de la réponse (score)
    content = response.choices[0].message.content.strip()
    try:
        score = int(content)
        return score
    except ValueError:
        print("Unexpected response:", content)
        return 0  


def getDepartementRegion(ville):
    """
    Retourne le département et la région d'une ville donnée, en utilisant le dictionnaire chargé.
    """
    ville = ville.lower().strip().replace(" ", "-").replace("--", "-").replace("œ", "oe")
    if ville in communes_dict.keys():
        return communes_dict[ville]
    return None, None


# Mesure du temps d'exécution du script
# start_time = time.time()
# calculateScore()
# end_time = time.time()
# print(f"Execution time: {end_time - start_time} seconds")

# calculateScore()
calculateScoreLocation("amiens", "paris")