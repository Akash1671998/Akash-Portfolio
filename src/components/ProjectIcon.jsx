import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import LocalShippingRoundedIcon from '@mui/icons-material/LocalShippingRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import VideocamRoundedIcon from '@mui/icons-material/VideocamRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import AppsRoundedIcon from '@mui/icons-material/AppsRounded';

const MAP = {
  storefront: StorefrontRoundedIcon,
  dispatch: LocalShippingRoundedIcon,
  forum: ForumRoundedIcon,
  videocam: VideocamRoundedIcon,
  analytics: AnalyticsRoundedIcon,
};

export default function ProjectIcon({ name, ...props }) {
  const Icon = MAP[name] ?? AppsRoundedIcon;
  return <Icon {...props} />;
}
