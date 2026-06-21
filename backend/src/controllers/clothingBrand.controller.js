let brands = [];

exports.getAll = (req, res) => {
  res.json(brands);
};

exports.create = (req, res) => {
  const brand = {
    id: Date.now(),
    ...req.body
  };

  brands.push(brand);
  res.status(201).json(brand);
};

exports.update = (req, res) => {
  const { id } = req.params;

  brands = brands.map(u =>
    u.id == id ? { ...u, ...req.body } : u
  );

  res.json({ message: "Atualizado" });
};

exports.remove = (req, res) => {
  const { id } = req.params;

  brands = brands.filter(u => u.id != id);

  res.json({ message: "Removido" });
};