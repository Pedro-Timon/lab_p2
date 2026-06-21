let users = [];

exports.getAll = (req, res) => {
  res.json(users);
};

exports.create = (req, res) => {
  const user = {
    id: Date.now(),
    ...req.body
  };

  users.push(user);
  res.status(201).json(user);
};

exports.update = (req, res) => {
  const { id } = req.params;

  users = users.map(u =>
    u.id == id ? { ...u, ...req.body } : u
  );

  res.json({ message: "Atualizado" });
};

exports.remove = (req, res) => {
  const { id } = req.params;

  users = users.filter(u => u.id != id);

  res.json({ message: "Removido" });
};