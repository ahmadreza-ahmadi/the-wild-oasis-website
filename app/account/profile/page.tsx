import SelectCountry from '@/app/_components/select-country';
import { auth } from '@/app/_lib/next-auth';
import { getGuestService } from '@/app/_services/guests';
import UpdateProfileForm from './_components/update-profile-form';

export const metadata = {
  title: 'Update Profile',
};

export default async function Page() {
  const session = await auth();
  const guest = await getGuestService(session?.user?.email || '');

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-4">
        Update your guest profile
      </h2>

      <p className="text-lg mb-8 text-primary-200">
        Providing the following information will make your check-in process
        faster and smoother. See you soon!
      </p>

      {guest && (
        <UpdateProfileForm
          guest={guest}
          selectCountryEl={
            <SelectCountry
              name="nationality"
              id="nationality"
              className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
              defaultCountry={guest?.nationality}
            />
          }
        />
      )}
    </div>
  );
}
