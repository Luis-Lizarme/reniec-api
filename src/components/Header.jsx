import { BuildingLibraryIcon } from '@heroicons/react/24/outline';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-default">
            <BuildingLibraryIcon className="h-8 w-8 text-blue-700" />
            <span className="font-bold text-xl text-gray-900 tracking-tight">Consultas DNI</span>
          </div>

          {/* Navigation - Empty for now as requested */}
          <nav className="hidden md:flex space-x-8">
            {/* Future links can go here */}
          </nav>
        </div>
      </div>
    </header>
  );
}
