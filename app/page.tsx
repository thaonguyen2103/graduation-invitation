import { Metadata } from 'next';
import data from '@/data.json';
import HomeIntro from '@/components/HomeIntro';

export async function generateMetadata(): Promise<Metadata> {
  const hostName = data.myInformation?.name || 'Bơ';
  const title = `Thiệp mời tốt nghiệp của ${hostName}`;
  const description = 'Chào mừng bạn đến với thiệp mời tốt nghiệp của Bơ. Mỗi khách mời đều có một đường link và bức thư riêng biệt!';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const sParams = searchParams ? await searchParams : {};
  const errorName = sParams?.error;
  const initialError = errorName ? `Bơ không mời ai tên ${errorName} cả.` : undefined;

  return (
    <HomeIntro
      hostInfo={data.myInformation}
      allGuests={data.guests}
      initialError={initialError}
    />
  );
}
