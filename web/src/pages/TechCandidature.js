import React, { useState } from 'react';
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'; // Ajout d'icônes

// --- Thème de couleurs modernes (similaire à Tailwind) ---
const COLOR_PRIMARY = '#1D4ED8'; // Bleu foncé (Bouton, titres)
const COLOR_ACCENT = '#93C5FD'; // Bleu clair (Focus, bordures)
const COLOR_SUCCESS = '#059669'; // Vert (Succès)
const COLOR_ERROR = '#DC2626'; // Rouge (Erreur)
const COLOR_BG_LIGHT = '#F9FAFB'; // Arrière-plan clair

const initialState = {
    nom: '',
    email: '',
    telephone: '',
    poste: '',
    disponibilite: '',
    salaire: '',
    competences: '',
    lettre: '',
    rgpd: false,
    cv: null
};

// Styles pour les messages d'erreur et les inputs
const errStyle = { color: COLOR_ERROR, fontSize: 13, marginTop: 4, display: 'flex', alignItems: 'center' };
const inputStyle = (error) => ({
    width: '100%',
    padding: '12px 16px', // Augmentation du padding
    borderRadius: 8, // Coins plus arrondis
    border: `1px solid ${error ? COLOR_ERROR : '#D1D5DB'}`,
    fontSize: 16,
    outline: 'none',
    transition: 'all 0.2s', // Transition douce
    boxShadow: error ? `0 0 0 3px ${COLOR_ERROR}30` : 'none',
    backgroundColor: '#fff',
});

// --- Composants réutilisables ---

const Field = ({ label, name, value, onChange, error, type = 'text', required, placeholder, ...rest }) => (
    <div style={{ marginBottom: 20 }}>
        <label htmlFor={name} style={{ fontWeight: 600, display: 'block', marginBottom: 8, color: '#374151' }}>
            {label} {required && <span style={{ color: COLOR_ERROR }}>*</span>}
        </label>
        <input
            id={name}
            name={name}
            value={value}
            type={type}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            aria-invalid={!!error}
            style={inputStyle(error)}
            {...rest}
        />
        {error && <div style={errStyle}><FaExclamationCircle style={{ marginRight: 5 }} /> {error}</div>}
    </div>
);

const TextArea = ({ label, name, value, onChange, error, required, ...rest }) => (
    <div style={{ marginBottom: 20 }}>
        <label htmlFor={name} style={{ fontWeight: 600, display: 'block', marginBottom: 8, color: '#374151' }}>
            {label} {required && <span style={{ color: COLOR_ERROR }}>*</span>}
        </label>
        <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            aria-invalid={!!error}
            style={{ ...inputStyle(error), minHeight: 140, resize: 'vertical' }} // Augmentation de la hauteur
            {...rest}
        />
        {error && <div style={errStyle}><FaExclamationCircle style={{ marginRight: 5 }} /> {error}</div>}
    </div>
);


export default function TechCandidature() {
    const [data, setData] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const e = {};
        if (!data.nom.trim()) e.nom = 'Nom requis';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Email invalide';
        if (!data.telephone.trim()) e.telephone = 'Téléphone requis';
        if (!data.poste.trim()) e.poste = 'Poste requis';
        if (!data.cv) e.cv = 'CV requis';
        if (!data.rgpd) e.rgpd = 'Consentement requis';
        if (data.lettre.length > 0 && data.lettre.length < 30) e.lettre = 'Min. 30 caractères';
        return e;
    };

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        setData(d => ({
            ...d,
            [name]: type === 'checkbox' ? checked : (type === 'file' ? files[0] : value)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const v = validate();
        setErrors(v);
        if (Object.keys(v).length) return;
        setSubmitting(true);
        try {
            // Simulation d’envoi
            await new Promise(r => setTimeout(r, 800));
            console.log('Données candidature:', data);
            setSubmitted(true);
            setData(initialState);
        } catch (err) {
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main style={{ 
            maxWidth: 880, 
            margin: '40px auto', 
            padding: '24px', 
            fontFamily: 'system-ui, sans-serif',
            backgroundColor: '#fff',
            borderRadius: 12,
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            border: `1px solid #E5E7EB`
        }}>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: COLOR_PRIMARY, marginBottom: 8 }}>
                Candidature Technique
            </h1>
            <p style={{ fontSize: 18, color: '#6B7280', marginBottom: 24 }}>
                Merci de compléter ce formulaire pour postuler à nos offres techniques.
            </p>
            
            {/* Message de succès stylisé */}
            {submitted && (
                <div 
                    role="status" 
                    style={{ 
                        background: `${COLOR_SUCCESS}10`, 
                        border: `1px solid ${COLOR_SUCCESS}`, 
                        color: COLOR_SUCCESS,
                        padding: 16, 
                        marginBottom: 24, 
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        fontWeight: 600
                    }}
                >
                    <FaCheckCircle style={{ marginRight: 10, minWidth: 20 }}/> Candidature envoyée avec succès. Nous vous contacterons rapidement.
                </div>
            )}
            
            <form onSubmit={handleSubmit} noValidate>
                <h2 style={{ fontSize: 22, fontWeight: 700, color: '#374151', marginBottom: 16, borderBottom: '2px solid #E5E7EB', paddingBottom: 8 }}>
                    Informations personnelles
                </h2>
                
                {/* Utilisation de Flex/Grid pour les champs de base */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
                    <Field label="Nom complet" name="nom" value={data.nom} onChange={handleChange} error={errors.nom} required />
                    <Field label="Email" name="email" type="email" value={data.email} onChange={handleChange} error={errors.email} required />
                    <Field label="Téléphone" name="telephone" value={data.telephone} onChange={handleChange} error={errors.telephone} required />
                    <Field label="Poste souhaité" name="poste" value={data.poste} onChange={handleChange} error={errors.poste} required placeholder="Ex: Développeur Front-End" />
                </div>

                <h2 style={{ fontSize: 22, fontWeight: 700, color: '#374151', marginTop: 30, marginBottom: 16, borderBottom: '2px solid #E5E7EB', paddingBottom: 8 }}>
                    Détails de la candidature
                </h2>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
                    <Field label="Disponibilité" name="disponibilite" value={data.disponibilite} onChange={handleChange} placeholder="Ex: 1 mois" />
                    <Field label="Salaire souhaité (€ brut/mois)" name="salaire" type="number" value={data.salaire} onChange={handleChange} min="0" />
                </div>
                
                <Field label="Compétences principales" name="competences" value={data.competences} onChange={handleChange} placeholder="Ex: React, Node.js, AWS. Mots-clés séparés par des virgules." />

                <TextArea
                    label="Lettre de motivation (Optionnelle, min. 30 caractères)"
                    name="lettre"
                    value={data.lettre}
                    onChange={handleChange}
                    error={errors.lettre}
                    required={false}
                    rows={6}
                    placeholder="Expliquez brièvement votre intérêt et vos motivations (facultatif si vous joignez un CV détaillé)."
                />

                <h2 style={{ fontSize: 22, fontWeight: 700, color: '#374151', marginTop: 30, marginBottom: 16, borderBottom: '2px solid #E5E7EB', paddingBottom: 8 }}>
                    Documents et confidentialité
                </h2>

                {/* Section CV */}
                <div style={{ marginBottom: 20, padding: 16, border: `1px dashed #D1D5DB`, borderRadius: 8, backgroundColor: COLOR_BG_LIGHT }}>
                    <label style={{ fontWeight: 600, display: 'block', marginBottom: 8, color: '#374151' }}>
                        CV (Fichier PDF uniquement) <span style={{ color: COLOR_ERROR }}>*</span>
                    </label>
                    <input
                        name="cv"
                        type="file"
                        accept="application/pdf"
                        onChange={handleChange}
                        aria-invalid={!!errors.cv}
                        style={{ padding: 8, border: 'none', width: '100%' }} // Style du champ fichier standard
                    />
                    {errors.cv && <div style={errStyle}><FaExclamationCircle style={{ marginRight: 5 }} /> {errors.cv}</div>}
                    {data.cv && <small style={{ display: 'block', marginTop: 8, color: COLOR_PRIMARY, fontWeight: 500 }}>
                        Fichier sélectionné: {data.cv.name}
                    </small>}
                </div>
                
                {/* Section RGPD */}
                <div style={{ marginBottom: 30 }}>
                    <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer', color: '#374151' }}>
                        <input
                            type="checkbox"
                            name="rgpd"
                            checked={data.rgpd}
                            onChange={handleChange}
                            aria-invalid={!!errors.rgpd}
                            style={{ width: 20, height: 20, flexShrink: 0, marginTop: 2 }}
                        />
                        <span>
                            J’accepte le traitement de mes données pour ce processus de recrutement, conformément à notre politique RGPD.
                            <span style={{ color: COLOR_ERROR }}> *</span>
                        </span>
                    </label>
                    {errors.rgpd && <div style={{...errStyle, marginLeft: 30 }}><FaExclamationCircle style={{ marginRight: 5 }} /> {errors.rgpd}</div>}
                </div>

                {/* Bouton de soumission stylisé */}
                <button
                    type="submit"
                    disabled={submitting}
                    style={{
                        background: COLOR_PRIMARY,
                        color: '#fff',
                        padding: '14px 28px',
                        border: 'none',
                        borderRadius: 8,
                        cursor: 'pointer',
                        fontSize: 18,
                        fontWeight: 700,
                        opacity: submitting ? 0.6 : 1,
                        transition: 'background 0.3s, opacity 0.3s',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 4px 6px -1px ${COLOR_PRIMARY}40`
                    }}
                >
                    {submitting ? (
                        <>Envoi en cours...</>
                    ) : (
                        <>
                            <FaPaperPlane style={{ marginRight: 10 }} /> Soumettre la candidature
                        </>
                    )}
                </button>
            </form>
        </main>
    );
}
