import Image from "next/image";
import Link from "next/link";
import nextjslogo from "@/public/nextjs.svg";
import daisyuilogo from "@/public/daisyUI.svg";
import twcsslogo from "@/public/tailwindcss.svg";
import tslogo from "@/public/typescript.svg";

export default function Home() {
  return (
      <div className="w-full flex flex-col gap-10 items-center justify-center m-auto p-5">
        <div className="flex flex-wrap items-center justify-center gap-15 p-5 drop-shadow-xl drop-shadow-black/20">
          <Image src={nextjslogo} width={80} height={80} alt="Next JS" />
          <Image src={twcsslogo} width={80} height={80} alt="Tailwind CSS" />
          <Image src={tslogo} width={80} height={80} alt="TypeScript" />
          <Image src={daisyuilogo} width={80} height={80} alt="daisyUI" />
        </div>
        <div className="bg-base-200 p-8 rounded-xl shadow-lg border-1 border-base-content/10">
          <h1 className="text-3xl font-bold text-center">Next.js + Tailwind CSS + TypeScript + daisyUI</h1>
          <div className="divider"></div>
          <h2 className="text-2xl font-bold"># Starter Plus</h2>
          <div className="flex justify-center my-5">
            <p className="text-sm">
              This is a starter for building modern web applications using <b>Next.js</b>, <b>Tailwind CSS</b> and <b>TypeScript</b> with <b>daisyUI</b>.<br/>
              It is pre-configured with a theme switcher to toggle between the default <a href="https://daisyui.com/docs/themes/#list-of-themes" className="link font-bold">themes</a> provided by daisyUI.
              <br/><br/>
              This version also includes a <b>Navbar</b> and <b>Footer</b> components to enhance the layout and navigation of your application.<br/>
              You can easily customize the components to fit your application needs.
            </p>
          </div>
          <div>
            <ul className="list bg-base-100 rounded-box shadow-md border-1 border-base-content/10">
              <li className="p-4 pb-2 text-xs opacity-80 tracking-wide">Check out the different layouts for more features.</li>
              
              <li className="list-row">
                <div className="text-4xl font-thin opacity-50 tabular-nums">01</div>
                <div className="list-col-grow">
                  <div className="font-bold"><Link href="/" className="hover:underline">Starter</Link></div>
                  <div className="text-xs font-semibold opacity-60">A perfect base for your application</div>
                </div>
                <div id="starter-btn" aria-label="Starter" className="btn btn-square btn-ghost">
                  <Link href="/" aria-label="Starter"><svg className="size-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor">
                    <path d="M10 16H7C4.79086 16 3 14.2091 3 12V12C3 9.79086 4.79086 8 7 8H10"/>
                    <path d="M16 12H8"/>
                    <path d="M14 16H17C19.2091 16 21 14.2091 21 12V12C21 9.79086 19.2091 8 17 8H14"/>
                    </g>
                    </svg>
                  </Link>
                </div>
              </li>
              
              <li className="list-row">
                <div className="text-4xl font-thin opacity-50 tabular-nums">02</div>
                <div className="list-col-grow">
                  <div className="font-bold flex items-center"><Link href="/starterplus" className="hover:underline">Starter Plus</Link>
                  <span className="ms-2 badge badge-xs badge-primary">Current</span></div>
                  <div className="text-xs font-semibold opacity-60">Includes Navbar, Footer and Theme Switcher</div>
                </div>
                <div id="starter-plus-btn" aria-label="Starter Plus" className="btn btn-square btn-ghost">
                  <Link href="/starterplus" aria-label="Starter Plus"><svg className="size-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor">
                    <path d="M10 16H7C4.79086 16 3 14.2091 3 12V12C3 9.79086 4.79086 8 7 8H10"/>
                    <path d="M16 12H8"/>
                    <path d="M14 16H17C19.2091 16 21 14.2091 21 12V12C21 9.79086 19.2091 8 17 8H14"/>
                    </g>
                    </svg>
                  </Link>
                </div>
              </li>
              
              <li className="list-row">
                <div className="text-4xl font-thin opacity-50 tabular-nums">03</div>
                <div className="list-col-grow">
                  <div className="font-bold"><Link href="/adminstarter" className="hover:underline">Admin Starter</Link></div>
                  <div className="text-xs font-semibold opacity-60">Includes Sidebar, Navbar, Footer and Theme Switcher</div>
                </div>
                <div id="admin-starter-btn" aria-label="Admin Starter" className="btn btn-square btn-ghost">
                  <Link href="/adminstarter" aria-label="Admin Starter"><svg className="size-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor">
                    <path d="M10 16H7C4.79086 16 3 14.2091 3 12V12C3 9.79086 4.79086 8 7 8H10"/>
                    <path d="M16 12H8"/>
                    <path d="M14 16H17C19.2091 16 21 14.2091 21 12V12C21 9.79086 19.2091 8 17 8H14"/>
                    </g>
                    </svg>
                  </Link>
                </div>
              </li>
              
            </ul>
          </div>
        </div>
      </div>
  );
}
