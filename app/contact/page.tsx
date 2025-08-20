import React from 'react';
import ContactForm from './contactForm';

const App: React.FC = () => {
  return (
    <div className='border-2 border-red-500 justify-center items-center'>
      <h1>Formulaire de Contact</h1>
      <ContactForm />
    </div>
  );
};

export default App;