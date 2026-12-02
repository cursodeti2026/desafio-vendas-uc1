const produto = "Caderno"; // Define o nome do produto vendido.
const precoUnitario = 40; // Define o preço de uma unidade em reais.
const quantidade = 4; // Define quantas unidades foram vendidas.
const descontoPercentual = 10; // Define o desconto percentual da venda.
const subtotal = precoUnitario * quantidade; // Multiplica o preço pela quantidade.
const valorDesconto = subtotal * (descontoPercentual / 100); // Calcula o desconto em reais.
const total = subtotal - valorDesconto; // Calcula o valor final da compra.
const pedidoValido = precoUnitario > 0 && quantidade > 0 && descontoPercentual >= 0 && descontoPercentual <= 
100; // Confere todas as regras de validade.
const freteGratis = total >= 150 && quantidade >= 3; // Exige as duas condições para o frete grátis.
const ofertaEspecial = total >= 100 || quantidade >= 5; // Aceita uma ou ambas as condições da oferta.
console.log("Produto:", produto); // Mostra o nome do produto.
console.log("Preço unitário: R$", precoUnitario.toFixed(2)); // Mostra o preço com duas casas decimais.
console.log("Quantidade:", quantidade); // Mostra a quantidade vendida.
console.log("Desconto (%):", descontoPercentual); // Mostra o percentual de desconto.
console.log("Subtotal: R$", subtotal.toFixed(2)); // Mostra o valor antes do desconto.
console.log("Desconto: R$", valorDesconto.toFixed(2)); // Mostra o desconto em reais.
console.log("Total: R$", total.toFixed(2)); // Mostra o total após o desconto.
console.log("Pedido válido:", pedidoValido); // Exibe true ou false para a validade.
console.log("Frete grátis:", freteGratis); // Exibe true ou false para o frete.
console.log("Oferta especial:", ofertaEspecial); // Exibe true ou false para a oferta.
