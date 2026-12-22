const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="text-neutral-600 mt-20 flex w-full items-center justify-center border-t border-[#e5e5e5] border-line pt-6">
      <p>© {year} All rights reserved to Khattab</p>
    </footer>
  );
};

export default Footer;
