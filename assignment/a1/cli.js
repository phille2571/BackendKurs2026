import { BaseCommand, CommandRegistry, TuiShell } from '@dbwebb/tui'
import { getProducts, getProduct, addProduct, getSuppliers } from './src/queries.js'

class ProductCommands extends BaseCommand {
  static description = {
    list: 'list          Lista alla produkter',
    show: 'show <id>     Visa en produkt',
    add: 'add <name> <description> <price> <quantity> <supplier_id>   Lägg till en produkt',
  }

  async list() {
    const products = await getProducts()
    return products
      .map((p) => `${p.id}. ${p.name}, ${p.price} kr, ${p.quantity} st (${p.supplier})`)
      .join('\n')
  }

  async show(id) {
    if (!Number.isInteger(Number(id))) {
      return this.fail('ID måste vara heltal')
    }
    const product = await getProduct(id)

    if (!product) {
      return this.fail(`Produkt ${id} finns inte`)
    }
    return `${product.id}. ${product.name}: ${product.description}, ${product.price} kr, ${product.quantity} st, (${product.supplier})`
  }

  async add(name, description, price, quantity, supplierId) {
    if (supplierId === undefined) {
      return this.fail('För få attribut, fyll i name, description, price, quantity och supplierId')
    }

    if (!Number.isInteger(Number(supplierId))) {
      return this.fail('Leverantörens ID måste vara heltal')
    }

    try {
      const id = await addProduct(name, description, price, quantity, supplierId)
      return `Ny produkt tillagd med ID: ${id}`
    } catch (error) {
      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return this.fail(`Leverantör med ${supplierId} finns inte`)
      }
      throw error
    }
  }
}

class SupplierCommands extends BaseCommand {
  static description = {
    list: 'list            Lista alla leverantörer',
  }

  async list() {
    const suppliers = await getSuppliers()
    return suppliers.map((s) => `${s.id}. ${s.name}, ${s.email}`).join('\n')
  }
}

const registry = new CommandRegistry()
registry.register('product', new ProductCommands())
registry.register('supplier', new SupplierCommands())

new TuiShell(registry, {
  welcomeMessage: 'Lagret',
}).start()
