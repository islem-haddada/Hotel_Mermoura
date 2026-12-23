import Link from 'next/link';
import { BsFillSendFill, BsTelephoneOutbound } from 'react-icons/bs';
import { BiMessageDetail } from 'react-icons/bi';

const quickLinks = ['Our Story', 'Get in Touch', 'Our Privacy Commitment', 'Terms of service', 'Customer Assistance'];
const experiences = ['Dining Experience', 'Wellness', 'Fitness', 'Sports', 'Events'];

const Footer = () => {
  return (
    <footer className='mt-20 scroll-mt-24' id='contact'>
      <div className='container mx-auto px-4'>
        <div className='border-t border-black/10 dark:border-white/10 pt-12'>
          <Link href='/' className='font-black text-2xl text-tertiary-dark'>
            Hotel Mermoura
          </Link>

          <h4 className='font-semibold text-2xl md:text-[35px] py-6'>Contact</h4>

          <div className='flex flex-wrap gap-12 items-start justify-between'>
            <div className='flex-1 min-w-[240px] space-y-3'>
              <p className='text-gray-600 dark:text-gray-300'>Guelma la gare</p>
              <div className='flex items-center'>
                <BsFillSendFill className='text-primary' />
                <p className='ml-2'>code with Islem &amp; Amir</p>
              </div>
              <div className='flex items-center'>
                <BsTelephoneOutbound className='text-primary' />
                <p className='ml-2'>032-4125-791</p>
              </div>
              <div className='flex items-center'>
                <BiMessageDetail className='text-primary' />
                <p className='ml-2'>code with Islem &amp; Amir</p>
              </div>
            </div>

            <div className='flex-1 md:text-right'>
              {quickLinks.map(link => (
                <p
                  key={link}
                  className='pb-3 text-gray-600 dark:text-gray-300 hover:text-tertiary-dark cursor-pointer transition-colors'
                >
                  {link}
                </p>
              ))}
            </div>

            <div className='flex-1 md:text-right'>
              {experiences.map(link => (
                <p
                  key={link}
                  className='pb-3 text-gray-600 dark:text-gray-300 hover:text-tertiary-dark cursor-pointer transition-colors'
                >
                  {link}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className='bg-tertiary-light h-10 md:h-[60px] mt-16 w-full bottom-0 left-0 flex items-center justify-center'>
        <p className='text-white text-xs md:text-sm font-medium'>
          © {new Date().getFullYear()} Hotel Mermoura — All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
