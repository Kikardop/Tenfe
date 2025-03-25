import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="mt-auto p-4 bg-blue-600 text-white flex justify-between items-center rounded-lg shadow-md">
      <div className="text-center">
        <p>&copy; Tenfe</p>
      </div>
      <div className="flex space-x-4">
        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
          <FaFacebook className="text-white hover:text-gray-300" size={24} />
        </a>
        <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
          <FaTwitter className="text-white hover:text-gray-300" size={24} />
        </a>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="text-white hover:text-gray-300" size={24} />
        </a>
      </div>
    </footer>
  );
}