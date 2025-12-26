'use client';

export function ClientLeak({ data }: { data: any }) {
    return (
        <div className="mt-4 p-4 border border-yellow-500 bg-yellow-50 rounded">
            <h3 className="font-bold text-yellow-700">Client Component (RSC Payload Leak)</h3>
            <p className="text-xs text-yellow-600">
                This component receives sensitive data in props. check the network response!
            </p>
            <details className="mt-2">
                <summary className="cursor-pointer text-xs">View Received Prop Keys (Safe-ish)</summary>
                <pre className="text-[10px] mt-1">
                    {Object.keys(data).join(', ')}
                </pre>
            </details>
        </div>
    );
}
