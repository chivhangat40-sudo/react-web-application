import { BackgroundPaths } from "@/components/ui/background-paths";

export function DemoBackgroundPaths() {
  return (
    <div className="relative w-full h-screen flex items-center justify-center">
      <BackgroundPaths />
      <div className="relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Your Content Here</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          The animated background layer is now ready to use
        </p>
      </div>
    </div>
  );
}
