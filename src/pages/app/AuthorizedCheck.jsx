import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { findAuthorizedByCode, fetchCustomer } from '../../data/supabaseData';
import { showLocker } from '../../utils/scan';

// Se abre al escanear el QR de una persona autorizada. Compara el documento y entrega lo que está listo.
const AuthorizedCheck = () => {
    const { code } = useParams();
    const [state, setState] = useState({ loading: true });

    useEffect(() => {
        (async () => {
            const person = /^[0-9a-f-]{36}$/i.test(code) ? await findAuthorizedByCode(code) : null;
            const customer = person?.users?.customer_id ? await fetchCustomer(person.users.customer_id).catch(() => null) : null;
            setState({ person, customer });
        })();
    }, [code]);

    if (state.loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={28} /></div>;
    const { person, customer } = state;
    if (!person) return (
        <div className="max-w-xl py-10">
            <h1 className="text-3xl font-bold text-white">Código no válido</h1>
            <p className="mt-3 text-text-muted">Este código no existe o el cliente quitó la autorización. No entregues paquetes con él.</p>
        </div>
    );
    const ready = (customer?.packages || []).filter((p) => p.status === 'Listo para Retiro');

    return (
        <div className="max-w-2xl space-y-8">
            <div>
                <p className="text-success font-semibold">Autorización vigente</p>
                <h1 className="mt-1 text-3xl font-bold text-white">{person.name}</h1>
                <p className="mt-2 text-lg text-white">Documento <span className="font-mono">{person.id_number}</span></p>
                <p className="mt-1 text-text-muted">Pídele su cédula o pasaporte y confirma que el número coincide.</p>
            </div>
            <div className="border-t border-white/10 pt-6">
                <p className="text-text-muted">Retira por</p>
                <p className="text-white font-semibold text-lg">{person.users?.name} <span className="font-mono text-primary">{showLocker(person.users?.locker_id)}</span></p>
                {customer && <Link to={`/app/customers/${customer.id}`} className="text-sm text-primary hover:underline">Ver cliente</Link>}
            </div>
            <div className="border-t border-white/10 pt-6">
                <h2 className="text-white font-bold">Listos para retirar ({ready.length})</h2>
                {ready.length ? (
                    <ul className="mt-3 divide-y divide-white/5">
                        {ready.map((p) => (
                            <li key={p.id} className="py-3 flex justify-between gap-4">
                                <span className="text-white">{p.description || 'Paquete'}</span>
                                <span className="font-mono text-sm text-text-muted">{p.tracking_number}</span>
                            </li>
                        ))}
                    </ul>
                ) : <p className="mt-2 text-text-muted">Este cliente no tiene paquetes listos ahora.</p>}
            </div>
        </div>
    );
};

export default AuthorizedCheck;
