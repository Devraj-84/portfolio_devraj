import React from 'react';

import devrajCert from '../../assets/Devraj Mahera.jpg.jpeg';
import vijaySalesCert from '../../assets/vijaysales.jpg';

const certifications = [
    {
        name: "Certificate of Appreciation (Reboot Fest)",
        organization: "GLS University",
        description: "Recognized for valuable contribution as a Volunteer in the Reboot Fest, demonstrating dedication, teamwork, and sincere efforts.",
        image: devrajCert,
        link: devrajCert
    },
    {
        name: "Experience Certificate (Sales Executive)",
        organization: "Vijay Sales",
        description: "Gained practical experience as a part-time Sales Executive from Jan 2026 to Jul 2026. Recognized for being sincere and hardworking.",
        image: vijaySalesCert,
        link: vijaySalesCert
    }
];

function CertificationCard({ cert }) {
  return (
      <a
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-4 hover:scale-105 transition-transform duration-300 w-full max-w-sm"
      >
        <img
            src={cert.image}
            alt={cert.name}
            width="150"
            height="150"
            className="border-2 border-gray-400 rounded-lg shadow-md bg-white p-2"
            style={{ objectFit: 'contain' }}
        />
        <div className="flex flex-col items-center text-center">
            <span className="text-lg font-bold">{cert.name}</span>
            <span className="text-sm font-semibold text-blue-600 mt-1">{cert.organization}</span>
            <p className="text-sm text-gray-700 mt-2 px-4">{cert.description}</p>
        </div>
      </a>
  );
}

function Certifications() {
  return (
      <div className="mt-8 px-6 mb-24">
        <h3 className="text-xl font-bold mb-6 text-center">Certifications</h3>
        {certifications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
              {certifications.map((cert, index) => (
                  <CertificationCard key={index} cert={cert} />
              ))}
            </div>
        ) : (
            <p className="text-center text-lg">
              No certifications yet — check back soon!
            </p>
        )}
      </div>
  );
}

export default Certifications;
