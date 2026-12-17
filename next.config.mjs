/** Static export: `npm run build` writes a plain HTML/CSS/JS site to /out
 *  that can be uploaded to any web host (cPanel, Hostinger, Netlify, S3...). */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // Hide the Next.js "N" developer button shown during `npm run dev`
  devIndicators: false,
};
export default nextConfig;
