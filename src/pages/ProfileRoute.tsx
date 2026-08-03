import ProfilePage from "@/components/profile/ProfilePage";
import { specializationProfileBySlug } from "@/data/profiles";
import NotFound from "@/pages/NotFound";

interface ProfileRouteProps {
  profileSlug: string;
}

const ProfileRoute = ({ profileSlug }: ProfileRouteProps) => {
  const specializationProfile = specializationProfileBySlug[profileSlug];

  return specializationProfile ? <ProfilePage specializationProfile={specializationProfile} /> : <NotFound />;
};

export default ProfileRoute;
