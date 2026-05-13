import { MetaFunction } from "@remix-run/node";
import Footer1 from "components/Footer/Footer1";
import WishListCom from "components/WishListCom/WishListCom";

export const meta: MetaFunction = ({ location, data }: any) => {
  const pathname = location.pathname;
  const canonicalUrl = data?.domain?.domain
    ? `https://${data?.domain?.domain}${pathname}`
    : `https://10turtle.com${pathname}`;

  const pageTitle = "Wishlist | Save Your Favourite 10turtle Services";
  const pageDescription =
    "Save and manage your favourite 10turtle services in your personal wishlist. Revisit, compare and order when you're ready — browse all our services today!";

  return [
    { title: `${pageTitle} | 10turtle` },
    { name: "description", content: pageDescription },
    { property: "og:title", content: `${pageTitle} | 10turtle` },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { tagName: "link", rel: "canonical", href: canonicalUrl },
    {
      property: "og:image",
      content: "https://10turtle.com/ogimg/wishlist.png",
    },
    {
      property: "og:description",
      content: pageDescription,
    },
    {
      name: "keywords",
      content:
        "Why choose 10turtle, graphic design agency, branding services, innovative design agency, creative design solutions, logo design, professional graphic designers, visual design experts, custom branding",
    },
    { name: "twitter:title", content: `${pageTitle} | 10turtle` },
    { name: "twitter:description", content: pageDescription },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: `https://10turtle.com${pathname}`,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "en-AE",
      href: `https://10turtle.ae${pathname}`,
    },
  ];
};

export default function Wishlist() {
  return (
    <>
      <WishListCom />
      <Footer1 />
    </>
  );
}
