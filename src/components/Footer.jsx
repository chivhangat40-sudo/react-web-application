import React from 'react';

export default function Footer() {
  return (
    <footer className="py-10">
      <div className="mx-auto max-w-7xl px-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Focus — Built with care.
      </div>
    </footer>
  );
}
