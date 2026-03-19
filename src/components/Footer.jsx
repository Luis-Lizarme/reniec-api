export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-2">
          <p className="text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} CONSULTA DNI - PERÚ
          </p>
          <p className="text-center text-xs font-medium text-gray-500">
            Desarrollado con ❤️ por <span className="text-blue-600 font-semibold">Luis Lizarme</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
