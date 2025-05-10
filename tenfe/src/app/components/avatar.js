"use client";
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';


export default function Avatar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const dropdownRef = useRef(null);
    const router = useRouter();
    const path = usePathname();

    // Function to check if the user is authenticated
    const checkAuthentication = () => {
        const token = localStorage.getItem('access_token');
        setIsAuthenticated(!!token); // Update authentication state based on token presence
    };

    // Check authentication on component mount
    useEffect(() => {
        checkAuthentication();
    }, []);

    // Listen for custom "authChange" event
    useEffect(() => {
        const handleAuthChange = () => {
            checkAuthentication();
        };

        window.addEventListener('authChange', handleAuthChange);
        return () => {
            window.removeEventListener('authChange', handleAuthChange);
        };
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Function to handle logout
    const handleLogout = () => {
        localStorage.removeItem('access_token'); // Remove the token
        setIsAuthenticated(false); // Update authentication state
        window.dispatchEvent(new Event('authChange')); // Notify other components
        router.push('/vistas/inicio_sesion'); // Redirect to login page
    };


    const canToggle = isAuthenticated || (!isAuthenticated && path === '/');

return (
    <div className="relative" ref={dropdownRef}>
     <button
       onClick={() => canToggle && setIsOpen(!isOpen)}
       className="flex items-center focus:outline-none"
     >
        <div className="h-8 w-8 rounded-full overflow-hidden border-2 border-gray-600">
          <FontAwesomeIcon icon={faUser} />
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
+         {isAuthenticated ? (
            <>
              <Link
                href="/vistas/datos_personales"
                className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                onClick={() => setIsOpen(false)}
              >
                Datos Personales
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
              >
                Logout
              </button>
            </>
         ) : (
           <Link
             href="/vistas/inicio_sesion"
             className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
             onClick={() => setIsOpen(false)}
           >
             Iniciar Sesión
           </Link>
         )}
        </div>
      )}
    </div>
  );
}