import { prisma } from "./lib/prisma";

async function run() {
  // const createUser = await prisma.user.create({
  //   data: {
  //     name: "Jhankar Mahabub",
  //     email: "jhankar@gmail.com",
  //   },
  // });

  // console.log("Created User: ", createUser);

  // * Created post for user id = 1

  // const createPost = await prisma.post.create({
  //   data:{
  //     title:"This is title!",
  //     content:"This is content!",
  //     userId: 1
  //   }
  // })

  // console.log("Created Post: ", createPost);

  // * Created Profile for user id = 1
  // const createProfile = await prisma.profile.create({
  //   data: {
  //     bio: "This is id 1 bio",
  //     userId: 1,
  //   },
  // });

  // console.log("Created Profile: ", createProfile);

  // * Retrieve All User
  // const user = await prisma.user.findMany({
  // include:{
  //   posts: true,
  //   profiles: true,
  // },
  //   select: {
  //     id: true,
  //     name: true,
  //     email: true,
  //     posts: true,
  //     profiles: true,
  //   },
  // });
  // console.dir(user, { depth: Infinity });
  // *Update User
  // const updateUser = await prisma.profile.update({
  //   where: {
  //     userId: 1
  //   },
  //   data:{
  //     bio: "This  is Sujan Chakma bio!",
  //     dateOfBirth : "2026-01-04T17:37:15.316Z"
  //   }
  // })

  // console.log("Update User:", updateUser);


  // *Delete User

  // const deleteUser = await prisma.user.delete({
  //   where:{
  //     id: 1
  //   }
  // })

  // console.log("Delete User:", deleteUser);

  // * Get User by id
  // const getUserById = await prisma.user.findUnique({
  //   where:{
  //     id: 1
  //   },
  //   select:{
  //     id: true,
  //     name: true,
  //     email: true,
  //     posts: true,
  //     profiles: true
  //   }
  // })
  // console.log("Get User:", getUserById);

  // * Upsert User -> if find = update, if not create

  const upsertUser = await prisma.user.upsert({
    where:{
      email: "jkr@gmail.com"
    },
    update:{
      name: "Jhankar Mahbub2"
    },
    create:{
      name: "Jhankar Mahbub3",
      email: "jkr@gmail.com"
    }
  })
  console.log("Upsert User:", upsertUser);

  
}

run();
