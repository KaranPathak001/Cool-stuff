import { getPhotos } from "@/lib/getPhotos";
import BirthdayExperience from "@/components/BirthdayExperience";

export default function Page() {
  const photos = getPhotos();
  return <BirthdayExperience photos={photos} />;
}
