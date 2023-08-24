import { useRouter } from 'next/router';

const Footer = () => {
  const router = useRouter();

  return (
    <>
      <footer className="bg-primary-foreground">
        {/* <Separator /> */}
        <div className="py-6 text-sm">
          <div className="flex items-center justify-center gap-11">
            <p className="cursor-default text-center text-sm">2022 Story Line Narrative AG</p>
            <p className="cursor-default text-center text-sm">Landstrasse 63</p>
            <p className="cursor-default text-center text-sm">94900 Vaduz - Liechtenstein</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
