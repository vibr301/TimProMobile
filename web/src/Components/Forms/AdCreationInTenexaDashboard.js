import CompetencePicker from "../Dashboard/CompetencePicker";

const CreateAdTenexaDashboard = ({
                                     newAd,
                                     handleChange,
                                     handleSubmit,
                                     companySearch,
                                     handleCompanySearch,
                                     companySuggestions,
                                     selectCompany
                                 }) => {
    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-md mb-6">
            <input type="text" name="title" placeholder="Titre" onChange={handleChange} className="p-2 border rounded w-full mb-2" required />
            <textarea name="description" placeholder="Description" onChange={handleChange} className="p-2 border rounded w-full mb-2" required />
            <input type="text" name="sector" placeholder="Secteur" onChange={handleChange} className="p-2 border rounded w-full mb-2" required />
            <input type="text" name="city" placeholder="Ville" onChange={handleChange} className="p-2 border rounded w-full mb-2" required />
            <CompetencePicker/>

            {/* Champ Recherche Entreprise */}
            <div className="relative">
                <input
                    type="text"
                    placeholder="Rechercher une entreprise"
                    value={companySearch}
                    onChange={handleCompanySearch}
                    className="p-2 border rounded w-full mb-2"
                    required
                />
                {companySuggestions.length > 0 && (
                    <ul className="absolute z-10 bg-white border rounded w-full max-h-40 overflow-auto shadow-lg">
                        {companySuggestions.map((company) => (
                            <li
                                key={company.id}
                                className="p-2 hover:bg-gray-200 cursor-pointer"
                                onClick={() => selectCompany(company)}
                            >
                                {company.name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <button type="submit" className="p-2 bg-blue-500 text-white rounded w-full">Créer l'annonce</button>
        </form>
    );
};

export default CreateAdTenexaDashboard;
