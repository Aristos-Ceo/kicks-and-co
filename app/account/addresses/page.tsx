import Link from 'next/link';
import { redirect } from 'next/navigation';
import PageShell from '@/components/page-shell';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { deleteAddressAction, saveAddressAction, setDefaultAddressAction } from '@/app/actions/addresses';

type Address = { id: string; label: string; recipient_name: string; phone: string; address_line_1: string; address_line_2: string | null; city: string; state: string | null; postal_code: string | null; country: string; is_default: boolean };

export default async function AddressesPage({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string; error?: string }> }) {
  const params = await searchParams;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return <PageShell><section className="page-intro"><span className="eyebrow">ACCOUNT / ADDRESS BOOK</span><h1>YOUR <em>ADDRESSES.</em></h1><p>Connect Supabase to activate your private address book.</p><Link className="button button-dark" href="/account/login">SIGN IN ↗</Link></section></PageShell>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/account/login');
  const { data } = await supabase.from('customer_addresses').select('*').eq('user_id', user.id).order('is_default', { ascending: false }).order('created_at', { ascending: false });
  const addresses = (data || []) as Address[];
  return <PageShell>
    <section className="page-intro"><span className="eyebrow">KICKS AND CO. MEMBERS / DELIVERY DETAILS</span><h1>YOUR <em>ADDRESSES.</em></h1><p>Manage the places connected to your rotation. Your address book is private to your account.</p></section>
    <section className="address-book-layout">
      <div className="address-book-list"><div className="address-book-heading"><h2>SAVED LOCATIONS</h2><span>{addresses.length} SAVED</span></div>
        {params.saved && <p className="form-message" role="status">Your address book has been updated.</p>}
        {params.deleted && <p className="form-message" role="status">The address was deleted.</p>}
        {params.error && <p className="form-error" role="alert">We could not save that address. Check the details and try again.</p>}
        {addresses.length ? addresses.map(address => <article className="address-card" key={address.id}>
          <div className="address-card-head"><div><span className="eyebrow">{address.label.toUpperCase()}</span><h3>{address.recipient_name}</h3></div>{address.is_default && <span className="address-default">DEFAULT</span>}</div>
          <p>{address.address_line_1}{address.address_line_2 ? `, ${address.address_line_2}` : ''}<br />{address.city}{address.state ? `, ${address.state}` : ''} {address.postal_code || ''}<br />{address.country}</p>
          <small>{address.phone}</small>
          <div className="address-card-actions">{!address.is_default && <form action={setDefaultAddressAction}><input type="hidden" name="id" value={address.id}/><button type="submit">MAKE DEFAULT</button></form>}<form action={deleteAddressAction}><input type="hidden" name="id" value={address.id}/><button type="submit" className="address-delete">DELETE</button></form></div>
          <details className="address-edit"><summary>EDIT ADDRESS</summary><form action={saveAddressAction} className="address-form"><input type="hidden" name="id" value={address.id}/>{addressFields(address)}</form></details>
        </article>) : <div className="empty-state">No saved addresses yet. Add a delivery location to make your next checkout easier.</div>}
      </div>
      <aside className="address-add-panel"><span className="eyebrow">NEW LOCATION / 001</span><h2>ADD AN<br/><em>ADDRESS.</em></h2><form action={saveAddressAction} className="address-form">{addressFields()}</form></aside>
    </section>
  </PageShell>;
}

function addressFields(address?: Address) {
  return <>
    <label>LABEL<input name="label" defaultValue={address?.label || 'Home'} required maxLength={40}/></label>
    <label>RECIPIENT NAME<input name="recipient_name" defaultValue={address?.recipient_name || ''} required minLength={2}/></label>
    <label>PHONE<input name="phone" defaultValue={address?.phone || ''} required/></label>
    <label>ADDRESS LINE 1<input name="address_line_1" defaultValue={address?.address_line_1 || ''} required/></label>
    <label>ADDRESS LINE 2<input name="address_line_2" defaultValue={address?.address_line_2 || ''}/></label>
    <div className="address-form-pair"><label>CITY<input name="city" defaultValue={address?.city || ''} required/></label><label>STATE<input name="state" defaultValue={address?.state || ''}/></label></div>
    <div className="address-form-pair"><label>POSTAL CODE<input name="postal_code" defaultValue={address?.postal_code || ''}/></label><label>COUNTRY<input name="country" defaultValue={address?.country || 'Nigeria'} required/></label></div>
    <label className="address-default-toggle"><input type="checkbox" name="is_default" defaultChecked={address?.is_default || false}/> MAKE THIS MY DEFAULT ADDRESS</label>
    <button type="submit" className="button button-dark">SAVE ADDRESS ↗</button>
  </>;
}
