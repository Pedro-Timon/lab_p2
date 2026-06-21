let motorcycles = [];

exports.getAll = (req, res) => {
  res.json(motorcycles);
};

exports.create = (req, res) => {
  const motorcycle = {
    id: Date.now(),
    ...req.body
  };

  motorcycles.push(motorcycle);
  res.status(201).json(motorcycle);
};

exports.update = (req, res) => {
  const { id } = req.params;

  motorcycles = motorcycles.map(u =>
    u.id == id ? { ...u, ...req.body } : u
  );

  res.json({ message: "Atualizado" });
};

exports.remove = (req, res) => {
  const { id } = req.params;

  motorcycles = motorcycles.filter(u => u.id != id);

  res.json({ message: "Removido" });
};