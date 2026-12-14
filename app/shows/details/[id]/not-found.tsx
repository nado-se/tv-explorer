export default function NotFound() {
  return (
   <div className="flex flex-col items-center justify-center mt-32">
        <div className="text-4xl">😢</div> 
        <p className="text-2xl">Die Show konnte nicht gefunden werden.</p>
        <a href="/shows" className="mt-4 rounded bg-black text-white px-4 py-2 hover:bg-gray-800">
          Zurück zu den Shows
        </a>
        </div>
  );
}