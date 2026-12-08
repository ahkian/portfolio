import Link from 'next/link'

export default function NavBar(){
    return(
        <div className='flex justify-evenly items-center w-full h-20 nav bg-black font-bold'>
            <div className='text-yellow-200 hover:sky-700'>
                <Link href='/'>Home</Link>
            </div>
            <div className='text-yellow-200 hover:sky-700'>
                <Link href='/experience'>Experience</Link>
            </div>
            <div className='text-yellow-200 hover:sky-700'>
                <Link href='/about'>About Me</Link>
            </div>
            <div className='text-yellow-200 hover:sky-700'>
                <Link href='/contact'>Contact</Link>
            </div>
        </div>
    )
}