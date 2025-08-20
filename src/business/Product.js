export class Product {
  constructor(name, quantity, price) {
    if (!name || quantity < 0 || price < 0) {
      throw new Error("Dados inválidos para o produto.");
    }
    this.name = name;
    this.quantity = quantity;
    this.price = price;
  }

  addStock(amount) {
    if (amount <= 0) throw new Error("Quantidade inválida para entrada.");
    this.quantity += amount;
  }

  removeStock(amount) {
    if (amount <= 0) throw new Error("Quantidade inválida para saída.");
    if (amount > this.quantity) throw new Error("Estoque insuficiente.");
    this.quantity -= amount;
  }
}
