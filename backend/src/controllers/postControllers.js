async function createPost() {
  const { authorId, content, title } = req.body;

  await createPost(authorId, content, title);

  return res.status(200).json({
    
  })
}
