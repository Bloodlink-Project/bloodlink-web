'use client';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { useAppSelector } from '@/lib/hooks';
import Footer from '@/components/common/footer';
import CTACard from '@/components/home/cta-card';
import CircleCard from '@/components/home/circle-card';
import { Link } from '@/i18n/navigations';
import NextLink from 'next/link';
import { AccountType } from '@/lib/schemas/common/types';
import { useLazyDonationCentersListQuery } from '@/lib/api/donation-centers/donation-centers.api';
import LocationPicker from '@/components/bloodbank/donation-centers/location-picker';

const Home = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [points, setPoints] = useState<
    { latitude: number; longitude: number; description?: string }[]
  >([]);
  const handleClick = () => {
    setShowMenu(!showMenu);
  };

  const user = useAppSelector((state) => state.auth.user);
  const accountType = useAppSelector((state) => state.auth.accountType);

  const [trigger] = useLazyDonationCentersListQuery();

  useEffect(() => {
    trigger({ page: 1, limit: 100 })
      .unwrap()
      .then((response) => {
        if (response?.items) {
          const mappedPoints = response.items.map(
            ({ latitude, longitude, name }) => ({
              latitude,
              longitude,
              description: name || 'Donation Center',
            })
          );
          setPoints(mappedPoints);
        }
      })
      .catch((error) => {
        console.error('Failed to fetch donation centers:', error);
      });
  }, [trigger]);

  return (
    <div>
      <div className="relative bg-gradient-to-br from-[#FFCBD7] to-[#BFC2FF] h-screen ">
        {/* Web nav */}
        <nav className="flex justify-between items-center py-4 px-10 z-20">
          <div>
            <h1 className="font-semibold">Bloodlink</h1>
          </div>

          <div className=" hidden md:block">
            <ul className="flex justify-between items-center gap-10">
              <li className="bg-white px-4 py-1 rounded-2xl">
                <Link href={'/'}>Home</Link>
              </li>
              <li>
                <Link href={'/about'}>About</Link>
              </li>
            </ul>
          </div>

          {user ? (
            <NextLink href="/api/auth/logout" className="z-10" prefetch={false}>
              <div className="bg-button text-white py-1 px-3 rounded-2xl hidden md:block z-20">
                Sign Out
              </div>
            </NextLink>
          ) : (
            <Link href="/auth/signup" className="z-10">
              <div className="bg-primary text-white py-1 px-3 rounded-2xl hidden md:block z-20">
                Sign Up
              </div>
            </Link>
          )}
        </nav>

        {/* Mobile nav */}
        <div
          onClick={handleClick}
          className="sm:hidden absolute right-8 z-10 top-4"
        >
          {showMenu ? (
            <FontAwesomeIcon icon={faTimes} />
          ) : (
            <FontAwesomeIcon icon={faBars} />
          )}
        </div>

        {/* Mobile Menu */}
        <ul
          className={
            showMenu
              ? 'absolute top-0 left-0 w-full h-screen bg-[#cfdbed] bg-opacity-95 backdrop-blur flex flex-col justify-center items-center'
              : 'hidden'
          }
        >
          <li className="py-6 text-4xl">Home</li>
          <li className="py-6 text-4xl">About</li>
          <li className="py-6 text-4xl">Sign Up</li>
        </ul>

        <Image
          src="/Heroimage2.png"
          alt="Picture of blood donation"
          width={450}
          height={400}
          className="absolute -bottom-1 md:-top-1 right-0 w-64 md:w-[463px]"
        />
        <div className="ml-10 mt-28">
          <h1 className="text-3xl md:text-6xl w-full font-semibold">
            Saving Lives
          </h1>
          <h1 className="text-3xl md:text-6xl w-full font-semibold pt-8">
            Through Bloodlink
          </h1>
          <p className="w-full md:w-[500px] text-xl font-light pt-5 leading-10 px-3">
            Empowering donors to save lives and hospitals to ensure blood
            availability during emergencies
          </p>
        </div>

        <div className="flex items-end gap-10">
          <Link
            href={
              accountType === AccountType.DONOR
                ? '/'
                : accountType === AccountType.BLOODBANK
                ? '/bloodbank/dashboard'
                : '/hospital/dashboard'
            }
          >
            <button className="bg-white py-2 px-5 rounded-xl mt-10 ml-10 shadow-md">
              {accountType === AccountType.DONOR ? 'Donate' : 'Dashboard'}
            </button>
          </Link>
          <div className="flex items-center gap-2 py-2">
            <Image
              src="/invicon.png"
              alt="this is an icon"
              width={20}
              height={20}
            />
            <p>Manage Inventory</p>
          </div>
        </div>
      </div>

      <div className="relative ">
        <h1 className="font-bold text-center mx-auto text-4xl md:text-5xl my-20">
          Why chooose us?
        </h1>
        <div>
          <div className="flex justify-between mx-10">
            <CircleCard
              icon="/reminder.png"
              title="Reminder"
              description="Find your next donation date with ease."
            />
            <CircleCard
              icon="/prediction.png"
              title="Prediction"
              description="Access predictive analytics to manage blood inventory."
            />
          </div>

          <div className="flex justify-between items-start md:mx-32 mt-10 mx-10">
            <CircleCard
              icon="/tracking.png"
              title="Tracking"
              description="Track where your blood saves lives."
            />
            <CircleCard
              icon="/reminder.png"
              title="Real-time Requests"
              description="Make real-time emergency donor requests."
            />
          </div>

          <div className="flex items-center justify-center gap-10 mt-10">
            <CircleCard
              icon="/location.png"
              title="Location"
              description="stay informed about donation drives near you."
            />
            <CircleCard
              icon="/manage.png"
              title="Management"
              description="View and manage blood supply effectively."
            />
          </div>
        </div>
        <Image
          src="/blooddrop.png"
          alt="Picture of a blood drop"
          width={400}
          height={400}
          className="absolute top-32 left-[450px] hidden md:block"
        />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center my-20 gap-10">
        <CTACard
          title="Donate now"
          description="Join BloodLink Today – Start Saving Lives!"
          button="Donate"
          image="/heart.png"
          link="/"
        />
        <CTACard
          title="Partner with us"
          description="Partner with BloodLink for Reliable Blood Supply Management."
          button="Register"
          image="/globe.png"
          link="/"
        />
      </div>

      <div className="flex flex-col md:flex-row  overflow-hidden bg-[#f2efe9] ">
        <div className="bg-[#791818] w-full md:w-1/2 text-white p-10  relative">
          <h1 className="font-bold text-4xl">Download the app</h1>
          <div className="flex items-center gap-14 mb-80">
            <div className="flex items-center gap-3 mt-10">
              <Image
                src="/appstore.png"
                alt="this is an icon"
                width={70}
                height={70}
              />
              <div>
                <p>DOWNLOAD ON THE</p>
                <h1 className="font-bold text-2xl">App Store</h1>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-10">
              <Image
                src="/playStore.png"
                alt="this is an icon"
                width={70}
                height={70}
              />
              <div>
                <p>GET IT ON</p>
                <h1 className="font-bold text-2xl">Google Play</h1>
              </div>
            </div>
          </div>

          <Image
            src="/Device 13PM.png"
            alt="Picture of a phone"
            width={400}
            height={400}
            className="bottom-0 left-0 absolute"
          />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center overflow-hidden">
          <LocationPicker points={points} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
