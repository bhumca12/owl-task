export const handleError = (err: Error, res: any) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
};