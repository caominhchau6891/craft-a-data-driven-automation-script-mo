interface AutomationScript {
  id: number;
  name: string;
  triggers: Array<{ event: string; condition: string }>;
  actions: Array<{ type: string; payload: any }>;
}

interface DataDrivenAutomation {
  scripts: Array<AutomationScript>;
  dataSources: Array<{ id: number; name: string; url: string }>;
}

class AutomationScriptMonitor {
  private dataDrivenAutomation: DataDrivenAutomation;

  constructor(dataDrivenAutomation: DataDrivenAutomation) {
    this.dataDrivenAutomation = dataDrivenAutomation;
  }

  public monitor(): void {
    console.log("Monitoring automation scripts...");

    this.dataDrivenAutomation.scripts.forEach((script) => {
      console.log(`Script ${script.name} is triggered by:`);
      script.triggers.forEach((trigger) => {
        console.log(`  - ${trigger.event} when ${trigger.condition}`);
      });

      console.log(`Script ${script.name} performs the following actions:`);
      script.actions.forEach((action) => {
        console.log(`  - ${action.type} with payload ${JSON.stringify(action.payload)}`);
      });
    });
  }

  public triggerScript(id: number): void {
    const script = this.dataDrivenAutomation.scripts.find((script) => script.id === id);
    if (script) {
      console.log(`Triggering script ${script.name}...`);
      script.actions.forEach((action) => {
        console.log(`  - Performing action ${action.type} with payload ${JSON.stringify(action.payload)}`);
      });
    } else {
      console.log(`Script with id ${id} not found.`);
    }
  }
}

const dataDrivenAutomation: DataDrivenAutomation = {
  scripts: [
    {
      id: 1,
      name: "New User Notification",
      triggers: [
        { event: "user created", condition: "user.role === 'admin'" },
        { event: "user updated", condition: "user.role === 'admin'" },
      ],
      actions: [
        {
          type: "send notification",
          payload: {
            to: "admin@example.com",
            subject: "New Admin User Created",
            body: "A new admin user has been created.",
          },
        },
      ],
    },
    {
      id: 2,
      name: "Low Stock Alert",
      triggers: [
        { event: "product updated", condition: "product.quantity <= 10" },
      ],
      actions: [
        {
          type: "send email",
          payload: {
            to: "inventory@example.com",
            subject: "Low Stock Alert",
            body: "The product quantity has fallen below 10.",
          },
        },
      ],
    },
  ],
  dataSources: [
    { id: 1, name: "User API", url: "https://example.com/api/users" },
    { id: 2, name: "Product API", url: "https://example.com/api/products" },
  ],
};

const monitor = new AutomationScriptMonitor(dataDrivenAutomation);
monitor.monitor();
monitor.triggerScript(1);