import { SHOW_VERIFY_MARKERS } from '@/data/company';

/** Wraps content that must be confirmed before launch.
 *  Shows a yellow "verify" marker while SHOW_VERIFY_MARKERS is true. */
export default function Verify({ as: Tag = 'span', className = '', children, ...rest }) {
  const cls = SHOW_VERIFY_MARKERS ? `v ${className}` : className;
  return <Tag className={cls.trim() || undefined} {...rest}>{children}</Tag>;
}
