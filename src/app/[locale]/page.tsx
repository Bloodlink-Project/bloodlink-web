import { cookies } from 'next/headers';
import HomePage from './HomePage';

const Home = async () => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('ACCESS_TOKEN')?.value;

  return (<HomePage  accessToken={accessToken}/>)
}

export default Home;
