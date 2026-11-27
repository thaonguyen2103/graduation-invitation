import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import data from '@/data.json';
import Invitation from '@/components/Invitation';

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ guestId: string }>;
  searchParams?: Promise<{ ten?: string; loi?: string }>;
}): Promise<Metadata> {
  const { guestId } = await params;
  const sParams = searchParams ? await searchParams : {};
  const cleanId = (guestId || '').toLowerCase().trim();
  const decodedName = decodeURIComponent(guestId || '').toLowerCase().trim();
  const guest = data.guests.find(
    (g) => g.id.toLowerCase() === cleanId || g.name.toLowerCase() === decodedName
  );

  const hostName = data.myInformation?.name || 'Bơ';
  const name = guest ? guest.name : (sParams?.ten || data.myInformation?.defaultGuestName || 'cậu');
  const message = guest ? guest.message : (sParams?.loi || data.myInformation?.defaultMessage || '');

  const title = `Thiệp mời gửi ${name} – ${hostName} tốt nghiệp 🎓`;

  return {
    title,
    description: message,
    openGraph: {
      title,
      description: message,
      type: 'website',
    },
  };
}

export default async function GuestPage({
  params,
  searchParams,
}: {
  params: Promise<{ guestId: string }>;
  searchParams?: Promise<{ ten?: string; loi?: string }>;
}) {
  const { guestId } = await params;
  const cleanId = (guestId || '').toLowerCase().trim();
  const decodedName = decodeURIComponent(guestId || '').toLowerCase().trim();

  const matchedGuest = data.guests.find(
    (g) => g.id.toLowerCase() === cleanId || g.name.toLowerCase() === decodedName
  );

  if (!matchedGuest) {
    const rawName = decodeURIComponent(guestId || '').replace(/-/g, ' ').trim();
    redirect(`/?error=${encodeURIComponent(rawName || 'này')}`);
  }

  const host = data.myInformation;

  const guest = {
    id: matchedGuest.id,
    name: matchedGuest.name,
    message: matchedGuest.message,
    isKnown: true,
  };

  return (
    <Invitation
      guest={guest}
      hostInfo={host}
      allGuests={data.guests}
    />
  );
}
