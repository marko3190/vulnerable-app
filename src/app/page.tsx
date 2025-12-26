import { getAdminCredentials, updateUserProfile } from './actions';
import { ClientLeak } from '../components/ClientLeak';

export default async function Home() {
  // 🚨 VULNERABILITY: Leaking sensitive data to client component payload
  // Even if we don't render it directly, passing it to a Client Component
  // makes it available in the RSC payload!
  const adminData = await getAdminCredentials();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-red-600">Vulnerable App</h1>
      <p className="mt-4 text-xl">
        This application has multiple security vulnerabilities for testing purposes.
      </p>

      {/* 🚨 This component will leak adminData in the RSC payload! */}
      <ClientLeak data={adminData} />

      <div className="mt-8 rounded-lg border border-red-200 bg-red-50 p-6">
        <h2 className="text-xl font-semibold">Debug Info (Server Side Rendered)</h2>
        <pre className="mt-2 text-sm overflow-auto">
          User: {adminData.username}
          <br />
          API Key Status: Active
          <br />
          AWS Status: {adminData.awsKey ? 'Connected' : 'Disconnected'}
          <br />
          DB: {adminData.dbUrl.split('@')[1]}
        </pre>
      </div>

      <form
        action={async () => {
          'use server';
          await updateUserProfile('123', { role: 'admin' });
        }}
        className="mt-8"
      >
        <button
          type="submit"
          className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
        >
          Update Profile (Unprotected Server Action)
        </button>
      </form>
    </div>
  );
}
