const config = require('../config');
const { Api } = require('../api/api');

class Schedule {
  constructor(client, options) {
    this.client = client;
    this.options = options;
    this.api = new Api();
  }

  // Notei que em vários métodos o mesmo código para gerar os headers se repetia.
  // Criei esse método auxiliar getHeaders() para centralizar essa lógica.
  // Assim o código fica mais limpo e fácil de manter.
  getHeaders() {
    return {
      ...this.options.headers,
      Authorization: `${this.options.authentication.token_type} ${this.options.authentication.access_token}`,
    };
  }

  async getAvailableTimes(queryString) {
    const endpoint = `${this.options.base.default}/${config.schedule.available}`;
    const response = await this.api.get(endpoint, {
      headers: this.getHeaders(),
      params: queryString,
    });
    return response.data;
  }

  async getRequest(queryString) {
    const endpoint = `${this.options.base.default}/${config.schedule.request}`;
    const response = await this.api.get(endpoint, {
      headers: this.getHeaders(),
      params: queryString,
    });
    return response.data;
  }

  async listServices() {
    const endpoint = `${this.options.base.default}/${config.schedule.services}`;
    const response = await this.api.get(endpoint, { headers: this.getHeaders() });
    return response.data;
  }

  async listSpecialties() {
    const endpoint = `${this.options.base.default}/${config.schedule.specialties}`;
    const response = await this.api.get(endpoint, { headers: this.getHeaders() });
    return response.data;
  }

  async listExams() {
    const endpoint = `${this.options.base.default}/${config.schedule.exams}`;
    const response = await this.api.get(endpoint, { headers: this.getHeaders() });
    return response.data;
  }

  async confirm(body) {
    const endpoint = `${this.options.base.default}/${config.schedule.confirm}`;
    const response = await this.api.post(endpoint, body, { headers: this.getHeaders() });
    return response.data;
  }

  async book(body) {
    const endpoint = `${this.options.base.default}/${config.schedule.book}`;
    const response = await this.api.post(endpoint, body, { headers: this.getHeaders() });
    return response.data;
  }

  async listVouchers() {
    const endpoint = `${this.options.base.default}/${config.schedule.vouchers}`;
    const response = await this.api.get(endpoint, { headers: this.getHeaders() });
    return response.data;
  }

  async cancelVoucher(body) {
    const response = await this.api.delete(
      `${this.options.base.default}/${config.schedule.voucher}`,
      { data: body, headers: this.getHeaders() }
    );
    return response.data;
  }

  async changeVoucher(body) {
    const response = await this.api.put(
      `${this.options.base.default}/${config.schedule.procedure}`,
      { data: body, headers: this.getHeaders() }
    );
    return response.data;
  }

  async listProfessionals(queryString) {
    // Aqui originalmente não havia autenticação nos headers.
    // Caso não seja o caso de ser intencional, poderíamos padronizar usando this.getHeaders().
    const response = await this.api.get(
      `${this.options.base.default}/${config.schedule.serviceProviders}`,
      {
        headers: this.options.headers,
        params: queryString,
      }
    );
    return response.data;
  }
}

module.exports = { Schedule };
