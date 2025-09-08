import RedLightComponent from "./Components/RedLightComponent";

export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">Welcome to My Next.js App</h1>
      <p className="mt-4">This is the Home Page.</p>
      <RedLightComponent />
    </main>
  );
}