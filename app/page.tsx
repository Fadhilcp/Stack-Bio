import { prisma } from "@/lib/db";

export default async function Home() {
  const users = await prisma.user.findMany();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
        Welcome to Stack Bio
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mt-4">
        Your one-stop solution for bioinformatics data management and analysis.
      </p>

      <p className="text-gray-600 dark:text-gray-300 mt-4">
        Users:
        {users.map((user: any) => (
          <span key={user.id} className="block">
            {user.name} - {user.email}
          </span>
        ))}
      </p>
    </div>
  );
}
