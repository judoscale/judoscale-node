class Report {
  constructor(adapters, config, metrics = [], bootedAt = null) {
    this.adapters = adapters
    this.config = config
    this.metrics = metrics
    this.bootedAt = bootedAt
  }

  payload() {
    const adapterMetadata = {}
    for (const adapter of this.adapters) {
      adapterMetadata[adapter.identifier] = adapter.meta || {}
    }

    return {
      container: this.config.platform.container,
      pid: process.pid,
      adapters: adapterMetadata,
      config: {
        version: this.config.version,
        container: this.config.platform.container,
        log_level: this.config.log_level,
      },
      metrics: this.metrics.map((metric) => [
        metric.time.getTime() / 1000,
        metric.value,
        metric.identifier,
        metric.queueName,
      ]),
      metadata: {
        booted_at: this.bootedAt,
      },
    }
  }
}

module.exports = Report
