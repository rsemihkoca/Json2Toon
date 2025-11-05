import Converter from './Converter';
import { Toaster } from './ui/toaster';

export default function Home() {
  return (
    <>
      <Converter />
      <Toaster />
    </>
  );
}