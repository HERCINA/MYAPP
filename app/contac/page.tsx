'use client'

import ContactForm from "../contact/contactForm";

export default function
  ContacPage() {
  return (
    <div>
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to My site</h1>
        <p className="text-lg">This the contact page</p>
      </div>
      <div className='border-1 border-gray-200 justify-center items-center mx-auto text-center mt-8'>
        <h1 className="font-bold">Formulaire de Contact</h1>
        <ContactForm />
      </div>
    </div>
  );
}