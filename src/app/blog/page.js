import Link from 'next/link';

export const metadata = { title: 'Blog', description: 'Bearing selection, maintenance and application insights.' };

export default function BlogPage() {
  const posts = [
    ['Deep Groove Ball Bearings Manufacturer in India','/images/products/deep-groove-ball.jpg','Understand why bearings fail and how correct selection improves uptime.'],
    ['Deep Groove vs Needle Roller Bearings','/images/products/needle-roller.jpg','Compare bearing types and identify the right solution for your application.'],
    ['Common Bearing Failures and Prevention','/images/products/cylindrical-roller.jpg','A practical guide to vibration, lubrication, mounting and replacement signs.'],
  ];
  return <section className="page-top"><div className="wrap"><h1 className="t">Latest Blogs</h1><div className="grid g3">{posts.map(([title,image,text]) => <article className="blog-card" key={title}><img src={image} alt={title} /><h2>{title}</h2><p>{text}</p><Link className="read-more" href="/products/">Read more →</Link></article>)}</div></div></section>;
}
