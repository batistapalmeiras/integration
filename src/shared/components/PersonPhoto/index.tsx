// Local
import { useRole } from '../../../features/access';
import { usePersonPhotoUrl } from '../../queries/memberPhotos';
import { UserRole } from '../../types/enums';
import { MemberPhoto } from '../MemberPhoto';
import { PhotoRow } from './styles';

interface IPersonPhotoProps {
  personId: string;
  size: number;
}

export function PersonPhoto({ personId, size }: IPersonPhotoProps) {
  const role = useRole();
  const url = usePersonPhotoUrl(personId, role === UserRole.GeneralAdmin).data ?? null;

  if (!url) return null;

  return (
    <PhotoRow>
      <MemberPhoto url={url} size={size} />
    </PhotoRow>
  );
}
