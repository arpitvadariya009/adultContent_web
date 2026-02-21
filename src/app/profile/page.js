"use client";

import React from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

export default function PrivacyPolicy() {
  return (
    <div className="flex bg-background min-h-screen text-textPrimary">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col">
        <Header />
        
        <div className="p-8 max-w-4xl mx-auto w-full">
            <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
            
            <div className="text-textSecondary space-y-4 leading-relaxed">
                <p>
                    Effective Date: {new Date().toLocaleDateString()}
                </p>
                <p>
                    Welcome to Kuku. We respect your privacy and are committed to protecting your personal data. 
                    This privacy policy will inform you as to how we look after your personal data when you visit our website 
                    and tell you about your privacy rights and how the law protects you.
                </p>
                
                <h2 className="text-xl font-semibold text-textPrimary mt-6">1. Information We Collect</h2>
                <p>
                    We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                    Identity Data, Contact Data, Technical Data, and Usage Data.
                </p>

                <h2 className="text-xl font-semibold text-textPrimary mt-6">2. How We Use Your Data</h2>
                <p>
                    We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                    Where we need to perform the contract we are about to enter into or have entered into with you.
                    Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.
                    Where we need to comply with a legal or regulatory obligation.
                </p>

                <h2 className="text-xl font-semibold text-textPrimary mt-6">3. Data Security</h2>
                <p>
                    We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
                </p>

                <h2 className="text-xl font-semibold text-textPrimary mt-6">4. Contact Us</h2>
                <p>
                    If you have any questions about this privacy policy or our privacy practices, please contact us at: support@kuku.com
                </p>
                <p className="mt-8 text-sm italic">
                    This is a generated placeholder privacy policy for demonstration purposes.
                </p>
            </div>
        </div>
      </main>
    </div>
  );
}
