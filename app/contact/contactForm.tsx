'use client'

import React, { useState } from 'react';

const ContactForm: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [submit, setSubmit] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
//send par API
        console.log({ name, email, message });

        // Réinitialiser le formulaire
        setName('');
        setEmail('');
        setMessage('');
        setSubmit(true);
    };
    return (
        <div>
            {submit ? (
                <h2>Merci !</h2>
            ) : (
                <form onSubmit={handleSubmit} className='mx-w-xl'>
                    <div className='mt-4'>
                        <label>Nom :</label>
                        <input className='border-2 border-purple-300'
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className='mt-4'>
                        <label>Email :</label>
                        <input className='border-2 border-purple-300 mt-2'
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className='mt-4'>
                        <label className=''>Message :</label>
                        <textarea className='border-2 border-purple-300 mt-2'
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Envoyer</button>
                </form>
            )}
        </div>
    );
};

export default ContactForm;