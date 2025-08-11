import Link from 'next/link';
export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gray-50">
            <div className="mb-8">
                {/* Uncomment and update src path if you have a logo */}
                {/* <Image src="/logo.png" alt="Hitayau Clinic" width={150} height={50} /> */}
            </div>
            
            <h1 className="text-6xl font-bold text-blue-600">404</h1>
            <h2 className="mt-4 text-2xl font-semibold text-gray-800">Page Not Found</h2>
            
            <p className="mt-4 text-gray-600 max-w-md">
                We&apos;re sorry, the page you are looking for could not be found. 
                It might have been moved, deleted, or never existed.
            </p>
            
            <Link href="/" className="mt-8 px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-900 transition-colors">
                Return to Homepage
            </Link>
        </div>
    );
}