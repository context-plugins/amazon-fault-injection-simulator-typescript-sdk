# Reference

> Source: [AmazonFaultInjectionSimulatorClient](src/client.ts)

## Actions

> Source: [Actions](src/resources/actions.ts)

<details>
<summary><code>getAction(request: Actions.GetActionRequest, options?: RequestOptions): ApiPromise&lt;GetActionResponse, Actions.GetActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified FIS action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.getAction({ id: "some example string" });
  // TODO: Handle 'response' of type GetActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Actions.GetActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions.getAction({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the action. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.getAction(request)`

- **OnSuccess**: <code>[GetActionResponse](src/models/get-action-response.ts)</code>
- **OnError**: throws <code>[Actions.GetActionError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.getAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetActionResponse, Actions.GetActionError&gt;</code>, with `result.value` of type <code>[GetActionResponse](src/models/get-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listActions(request?: Actions.ListActionsRequest, options?: RequestOptions): ApiPromise&lt;ListActionsResponse, Actions.ListActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the available FIS actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.listActions();
  // TODO: Handle 'response' of type ListActionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Actions.ListActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions.listActions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListActionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned nextToken value. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.listActions(request)`

- **OnSuccess**: <code>[ListActionsResponse](src/models/list-actions-response.ts)</code>
- **OnError**: throws <code>[Actions.ListActionsError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.listActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListActionsResponse, Actions.ListActionsError&gt;</code>, with `result.value` of type <code>[ListActionsResponse](src/models/list-actions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ExperimentTemplates

> Source: [ExperimentTemplates](src/resources/experiment-templates.ts)

<details>
<summary><code>createExperimentTemplate(request?: ExperimentTemplates.CreateExperimentTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreateExperimentTemplateResponse, ExperimentTemplates.CreateExperimentTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an experiment template. An experiment template includes the following components: Targets: A target can be a specific resource in your Amazon Web Services environment, or one or more resources that match criteria that you specify, for example, resources that have specific tags. Actions: The actions to carry out on the target. You can specify multiple actions, the duration of each action, and when to start each action during an experiment. Stop conditions: If a stop condition is triggered while an experiment is running, the experiment is automatically stopped. You can define a stop condition as a CloudWatch alarm. For more information, see experiment templates in the Fault Injection Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experimentTemplates.createExperimentTemplate();
  // TODO: Handle 'response' of type CreateExperimentTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type ExperimentTemplates.CreateExperimentTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experimentTemplates.createExperimentTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateExperimentTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ExperimentTemplatesRequest](src/models/experiment-templates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experimentTemplates.createExperimentTemplate(request)`

- **OnSuccess**: <code>[CreateExperimentTemplateResponse](src/models/create-experiment-template-response.ts)</code>
- **OnError**: throws <code>[ExperimentTemplates.CreateExperimentTemplateError](src/resources/experiment-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experimentTemplates.createExperimentTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateExperimentTemplateResponse, ExperimentTemplates.CreateExperimentTemplateError&gt;</code>, with `result.value` of type <code>[CreateExperimentTemplateResponse](src/models/create-experiment-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteExperimentTemplate(request: ExperimentTemplates.DeleteExperimentTemplateRequest, options?: RequestOptions): ApiPromise&lt;DeleteExperimentTemplateResponse, ExperimentTemplates.DeleteExperimentTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified experiment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experimentTemplates.deleteExperimentTemplate({ id: "some example string" });
  // TODO: Handle 'response' of type DeleteExperimentTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type ExperimentTemplates.DeleteExperimentTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experimentTemplates
  .deleteExperimentTemplate({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteExperimentTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the experiment template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experimentTemplates.deleteExperimentTemplate(request)`

- **OnSuccess**: <code>[DeleteExperimentTemplateResponse](src/models/delete-experiment-template-response.ts)</code>
- **OnError**: throws <code>[ExperimentTemplates.DeleteExperimentTemplateError](src/resources/experiment-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experimentTemplates.deleteExperimentTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteExperimentTemplateResponse, ExperimentTemplates.DeleteExperimentTemplateError&gt;</code>, with `result.value` of type <code>[DeleteExperimentTemplateResponse](src/models/delete-experiment-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExperimentTemplate(request: ExperimentTemplates.GetExperimentTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetExperimentTemplateResponse, ExperimentTemplates.GetExperimentTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified experiment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experimentTemplates.getExperimentTemplate({ id: "some example string" });
  // TODO: Handle 'response' of type GetExperimentTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type ExperimentTemplates.GetExperimentTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experimentTemplates
  .getExperimentTemplate({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetExperimentTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the experiment template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experimentTemplates.getExperimentTemplate(request)`

- **OnSuccess**: <code>[GetExperimentTemplateResponse](src/models/get-experiment-template-response.ts)</code>
- **OnError**: throws <code>[ExperimentTemplates.GetExperimentTemplateError](src/resources/experiment-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experimentTemplates.getExperimentTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetExperimentTemplateResponse, ExperimentTemplates.GetExperimentTemplateError&gt;</code>, with `result.value` of type <code>[GetExperimentTemplateResponse](src/models/get-experiment-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExperimentTemplates(request?: ExperimentTemplates.ListExperimentTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListExperimentTemplatesResponse, ExperimentTemplates.ListExperimentTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your experiment templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experimentTemplates.listExperimentTemplates();
  // TODO: Handle 'response' of type ListExperimentTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type ExperimentTemplates.ListExperimentTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experimentTemplates.listExperimentTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListExperimentTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned nextToken value. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experimentTemplates.listExperimentTemplates(request)`

- **OnSuccess**: <code>[ListExperimentTemplatesResponse](src/models/list-experiment-templates-response.ts)</code>
- **OnError**: throws <code>[ExperimentTemplates.ListExperimentTemplatesError](src/resources/experiment-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experimentTemplates.listExperimentTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListExperimentTemplatesResponse, ExperimentTemplates.ListExperimentTemplatesError&gt;</code>, with `result.value` of type <code>[ListExperimentTemplatesResponse](src/models/list-experiment-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateExperimentTemplate(request: ExperimentTemplates.UpdateExperimentTemplateRequest, options?: RequestOptions): ApiPromise&lt;UpdateExperimentTemplateResponse, ExperimentTemplates.UpdateExperimentTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified experiment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experimentTemplates.updateExperimentTemplate({ id: "some example string" });
  // TODO: Handle 'response' of type UpdateExperimentTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type ExperimentTemplates.UpdateExperimentTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experimentTemplates
  .updateExperimentTemplate({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateExperimentTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the experiment template. |
| <code>body?</code> | <code>[ExperimentTemplatesRequestUpdateExperimentTemplate](src/models/experiment-templates-request-update-experiment-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experimentTemplates.updateExperimentTemplate(request)`

- **OnSuccess**: <code>[UpdateExperimentTemplateResponse](src/models/update-experiment-template-response.ts)</code>
- **OnError**: throws <code>[ExperimentTemplates.UpdateExperimentTemplateError](src/resources/experiment-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experimentTemplates.updateExperimentTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateExperimentTemplateResponse, ExperimentTemplates.UpdateExperimentTemplateError&gt;</code>, with `result.value` of type <code>[UpdateExperimentTemplateResponse](src/models/update-experiment-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Experiments

> Source: [Experiments](src/resources/experiments.ts)

<details>
<summary><code>getExperiment(request: Experiments.GetExperimentRequest, options?: RequestOptions): ApiPromise&lt;GetExperimentResponse, Experiments.GetExperimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified experiment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experiments.getExperiment({ id: "some example string" });
  // TODO: Handle 'response' of type GetExperimentResponse
} catch (err) {
  // TODO: Handle 'err' of type Experiments.GetExperimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experiments.getExperiment({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetExperimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the experiment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experiments.getExperiment(request)`

- **OnSuccess**: <code>[GetExperimentResponse](src/models/get-experiment-response.ts)</code>
- **OnError**: throws <code>[Experiments.GetExperimentError](src/resources/experiments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experiments.getExperiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetExperimentResponse, Experiments.GetExperimentError&gt;</code>, with `result.value` of type <code>[GetExperimentResponse](src/models/get-experiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExperiments(request?: Experiments.ListExperimentsRequest, options?: RequestOptions): ApiPromise&lt;ListExperimentsResponse, Experiments.ListExperimentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your experiments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experiments.listExperiments();
  // TODO: Handle 'response' of type ListExperimentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Experiments.ListExperimentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experiments.listExperiments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListExperimentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned nextToken value. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |
| <code>experimentTemplateId?</code> | <code>string</code> | The ID of the experiment template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experiments.listExperiments(request)`

- **OnSuccess**: <code>[ListExperimentsResponse](src/models/list-experiments-response.ts)</code>
- **OnError**: throws <code>[Experiments.ListExperimentsError](src/resources/experiments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experiments.listExperiments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListExperimentsResponse, Experiments.ListExperimentsError&gt;</code>, with `result.value` of type <code>[ListExperimentsResponse](src/models/list-experiments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startExperiment(request?: Experiments.StartExperimentRequest, options?: RequestOptions): ApiPromise&lt;StartExperimentResponse, Experiments.StartExperimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts running an experiment from the specified experiment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experiments.startExperiment();
  // TODO: Handle 'response' of type StartExperimentResponse
} catch (err) {
  // TODO: Handle 'err' of type Experiments.StartExperimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experiments.startExperiment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartExperimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ExperimentsRequest](src/models/experiments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experiments.startExperiment(request)`

- **OnSuccess**: <code>[StartExperimentResponse](src/models/start-experiment-response.ts)</code>
- **OnError**: throws <code>[Experiments.StartExperimentError](src/resources/experiments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experiments.startExperiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartExperimentResponse, Experiments.StartExperimentError&gt;</code>, with `result.value` of type <code>[StartExperimentResponse](src/models/start-experiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopExperiment(request: Experiments.StopExperimentRequest, options?: RequestOptions): ApiPromise&lt;StopExperimentResponse, Experiments.StopExperimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the specified experiment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.experiments.stopExperiment({ id: "some example string" });
  // TODO: Handle 'response' of type StopExperimentResponse
} catch (err) {
  // TODO: Handle 'err' of type Experiments.StopExperimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.experiments.stopExperiment({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopExperimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the experiment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.experiments.stopExperiment(request)`

- **OnSuccess**: <code>[StopExperimentResponse](src/models/stop-experiment-response.ts)</code>
- **OnError**: throws <code>[Experiments.StopExperimentError](src/resources/experiments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.experiments.stopExperiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopExperimentResponse, Experiments.StopExperimentError&gt;</code>, with `result.value` of type <code>[StopExperimentResponse](src/models/stop-experiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>listExperimentResolvedTargets(request: Operations.ListExperimentResolvedTargetsRequest, options?: RequestOptions): ApiPromise&lt;ListExperimentResolvedTargetsResponse, Operations.ListExperimentResolvedTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the resolved targets information of the specified experiment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listExperimentResolvedTargets({
    experimentId: "some example string",
  });
  // TODO: Handle 'response' of type ListExperimentResolvedTargetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListExperimentResolvedTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listExperimentResolvedTargets({ experimentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListExperimentResolvedTargetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>experimentId</code> | <code>string</code> | The ID of the experiment. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned nextToken value. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |
| <code>targetName?</code> | <code>string</code> | The name of the target. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listExperimentResolvedTargets(request)`

- **OnSuccess**: <code>[ListExperimentResolvedTargetsResponse](src/models/list-experiment-resolved-targets-response.ts)</code>
- **OnError**: throws <code>[Operations.ListExperimentResolvedTargetsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listExperimentResolvedTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListExperimentResolvedTargetsResponse, Operations.ListExperimentResolvedTargetsError&gt;</code>, with `result.value` of type <code>[ListExperimentResolvedTargetsResponse](src/models/list-experiment-resolved-targets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SafetyLevers

> Source: [SafetyLevers](src/resources/safety-levers.ts)

<details>
<summary><code>getSafetyLever(request: SafetyLevers.GetSafetyLeverRequest, options?: RequestOptions): ApiPromise&lt;GetSafetyLeverResponse, SafetyLevers.GetSafetyLeverError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified safety lever.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.safetyLevers.getSafetyLever({ id: "some example string" });
  // TODO: Handle 'response' of type GetSafetyLeverResponse
} catch (err) {
  // TODO: Handle 'err' of type SafetyLevers.GetSafetyLeverError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.safetyLevers.getSafetyLever({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSafetyLeverResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the safety lever. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.safetyLevers.getSafetyLever(request)`

- **OnSuccess**: <code>[GetSafetyLeverResponse](src/models/get-safety-lever-response.ts)</code>
- **OnError**: throws <code>[SafetyLevers.GetSafetyLeverError](src/resources/safety-levers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.safetyLevers.getSafetyLever(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSafetyLeverResponse, SafetyLevers.GetSafetyLeverError&gt;</code>, with `result.value` of type <code>[GetSafetyLeverResponse](src/models/get-safety-lever-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSafetyLeverState(request: SafetyLevers.UpdateSafetyLeverStateRequest, options?: RequestOptions): ApiPromise&lt;UpdateSafetyLeverStateResponse, SafetyLevers.UpdateSafetyLeverStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified safety lever state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.safetyLevers.updateSafetyLeverState({ id: "some example string" });
  // TODO: Handle 'response' of type UpdateSafetyLeverStateResponse
} catch (err) {
  // TODO: Handle 'err' of type SafetyLevers.UpdateSafetyLeverStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.safetyLevers.updateSafetyLeverState({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSafetyLeverStateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the safety lever. |
| <code>body?</code> | <code>[SafetyLeversStateRequest](src/models/safety-levers-state-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.safetyLevers.updateSafetyLeverState(request)`

- **OnSuccess**: <code>[UpdateSafetyLeverStateResponse](src/models/update-safety-lever-state-response.ts)</code>
- **OnError**: throws <code>[SafetyLevers.UpdateSafetyLeverStateError](src/resources/safety-levers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.safetyLevers.updateSafetyLeverState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSafetyLeverStateResponse, SafetyLevers.UpdateSafetyLeverStateError&gt;</code>, with `result.value` of type <code>[UpdateSafetyLeverStateResponse](src/models/update-safety-lever-state-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tagging

> Source: [Tagging](src/resources/tagging.ts)

<details>
<summary><code>listTagsForResource(request: Tagging.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagging.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagging.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagging.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tagging.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tagging.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies the specified tags to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagging.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagging.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagging.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tagging.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tagging.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagging.untagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagging.untagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>tagKeys?</code> | <code>string[]</code> | The tag keys to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagging.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tagging.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TargetResourceTypes

> Source: [TargetResourceTypes](src/resources/target-resource-types.ts)

<details>
<summary><code>getTargetResourceType(request: TargetResourceTypes.GetTargetResourceTypeRequest, options?: RequestOptions): ApiPromise&lt;GetTargetResourceTypeResponse, TargetResourceTypes.GetTargetResourceTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified resource type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetResourceTypes.getTargetResourceType({
    resourceType: "some example string",
  });
  // TODO: Handle 'response' of type GetTargetResourceTypeResponse
} catch (err) {
  // TODO: Handle 'err' of type TargetResourceTypes.GetTargetResourceTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetResourceTypes
  .getTargetResourceType({ resourceType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTargetResourceTypeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceType</code> | <code>string</code> | The resource type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetResourceTypes.getTargetResourceType(request)`

- **OnSuccess**: <code>[GetTargetResourceTypeResponse](src/models/get-target-resource-type-response.ts)</code>
- **OnError**: throws <code>[TargetResourceTypes.GetTargetResourceTypeError](src/resources/target-resource-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetResourceTypes.getTargetResourceType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTargetResourceTypeResponse, TargetResourceTypes.GetTargetResourceTypeError&gt;</code>, with `result.value` of type <code>[GetTargetResourceTypeResponse](src/models/get-target-resource-type-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTargetResourceTypes(request?: TargetResourceTypes.ListTargetResourceTypesRequest, options?: RequestOptions): ApiPromise&lt;ListTargetResourceTypesResponse, TargetResourceTypes.ListTargetResourceTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the target resource types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetResourceTypes.listTargetResourceTypes();
  // TODO: Handle 'response' of type ListTargetResourceTypesResponse
} catch (err) {
  // TODO: Handle 'err' of type TargetResourceTypes.ListTargetResourceTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetResourceTypes.listTargetResourceTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTargetResourceTypesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned nextToken value. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetResourceTypes.listTargetResourceTypes(request)`

- **OnSuccess**: <code>[ListTargetResourceTypesResponse](src/models/list-target-resource-types-response.ts)</code>
- **OnError**: throws <code>[TargetResourceTypes.ListTargetResourceTypesError](src/resources/target-resource-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetResourceTypes.listTargetResourceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTargetResourceTypesResponse, TargetResourceTypes.ListTargetResourceTypesError&gt;</code>, with `result.value` of type <code>[ListTargetResourceTypesResponse](src/models/list-target-resource-types-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Targetaccountconfigurations

> Source: [Targetaccountconfigurations](src/resources/targetaccountconfigurations.ts)

<details>
<summary><code>createTargetAccountConfiguration(request: Targetaccountconfigurations.CreateTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise&lt;CreateTargetAccountConfigurationResponse, Targetaccountconfigurations.CreateTargetAccountConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a target account configuration for the experiment template. A target account configuration is required when accountTargeting of experimentOptions is set to multi-account. For more information, see experiment options in the Fault Injection Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetaccountconfigurations.createTargetAccountConfiguration({
    experimentTemplateId: "some example string",
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type CreateTargetAccountConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Targetaccountconfigurations.CreateTargetAccountConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetaccountconfigurations
  .createTargetAccountConfiguration({
    experimentTemplateId: "some example string",
    accountId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTargetAccountConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>experimentTemplateId</code> | <code>string</code> | The experiment template ID. |
| <code>accountId</code> | <code>string</code> | The Amazon Web Services account ID of the target account. |
| <code>body?</code> | <code>[ExperimentTemplatesTargetAccountConfigurationsRequest](src/models/experiment-templates-target-account-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetaccountconfigurations.createTargetAccountConfiguration(request)`

- **OnSuccess**: <code>[CreateTargetAccountConfigurationResponse](src/models/create-target-account-configuration-response.ts)</code>
- **OnError**: throws <code>[Targetaccountconfigurations.CreateTargetAccountConfigurationError](src/resources/targetaccountconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetaccountconfigurations.createTargetAccountConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTargetAccountConfigurationResponse, Targetaccountconfigurations.CreateTargetAccountConfigurationError&gt;</code>, with `result.value` of type <code>[CreateTargetAccountConfigurationResponse](src/models/create-target-account-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTargetAccountConfiguration(request: Targetaccountconfigurations.DeleteTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DeleteTargetAccountConfigurationResponse, Targetaccountconfigurations.DeleteTargetAccountConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified target account configuration of the experiment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetaccountconfigurations.deleteTargetAccountConfiguration({
    experimentTemplateId: "some example string",
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteTargetAccountConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Targetaccountconfigurations.DeleteTargetAccountConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetaccountconfigurations
  .deleteTargetAccountConfiguration({
    experimentTemplateId: "some example string",
    accountId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteTargetAccountConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>experimentTemplateId</code> | <code>string</code> | The ID of the experiment template. |
| <code>accountId</code> | <code>string</code> | The Amazon Web Services account ID of the target account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetaccountconfigurations.deleteTargetAccountConfiguration(request)`

- **OnSuccess**: <code>[DeleteTargetAccountConfigurationResponse](src/models/delete-target-account-configuration-response.ts)</code>
- **OnError**: throws <code>[Targetaccountconfigurations.DeleteTargetAccountConfigurationError](src/resources/targetaccountconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetaccountconfigurations.deleteTargetAccountConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteTargetAccountConfigurationResponse, Targetaccountconfigurations.DeleteTargetAccountConfigurationError&gt;</code>, with `result.value` of type <code>[DeleteTargetAccountConfigurationResponse](src/models/delete-target-account-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExperimentTargetAccountConfiguration(request: Targetaccountconfigurations.GetExperimentTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetExperimentTargetAccountConfigurationResponse, Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified target account configuration of the experiment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetaccountconfigurations.getExperimentTargetAccountConfiguration({
    experimentId: "some example string",
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type GetExperimentTargetAccountConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetaccountconfigurations
  .getExperimentTargetAccountConfiguration({
    experimentId: "some example string",
    accountId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetExperimentTargetAccountConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>experimentId</code> | <code>string</code> | The ID of the experiment. |
| <code>accountId</code> | <code>string</code> | The Amazon Web Services account ID of the target account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetaccountconfigurations.getExperimentTargetAccountConfiguration(request)`

- **OnSuccess**: <code>[GetExperimentTargetAccountConfigurationResponse](src/models/get-experiment-target-account-configuration-response.ts)</code>
- **OnError**: throws <code>[Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError](src/resources/targetaccountconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetaccountconfigurations.getExperimentTargetAccountConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetExperimentTargetAccountConfigurationResponse, Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError&gt;</code>, with `result.value` of type <code>[GetExperimentTargetAccountConfigurationResponse](src/models/get-experiment-target-account-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTargetAccountConfiguration(request: Targetaccountconfigurations.GetTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetTargetAccountConfigurationResponse, Targetaccountconfigurations.GetTargetAccountConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified target account configuration of the experiment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetaccountconfigurations.getTargetAccountConfiguration({
    experimentTemplateId: "some example string",
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type GetTargetAccountConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Targetaccountconfigurations.GetTargetAccountConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetaccountconfigurations
  .getTargetAccountConfiguration({
    experimentTemplateId: "some example string",
    accountId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTargetAccountConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>experimentTemplateId</code> | <code>string</code> | The ID of the experiment template. |
| <code>accountId</code> | <code>string</code> | The Amazon Web Services account ID of the target account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetaccountconfigurations.getTargetAccountConfiguration(request)`

- **OnSuccess**: <code>[GetTargetAccountConfigurationResponse](src/models/get-target-account-configuration-response.ts)</code>
- **OnError**: throws <code>[Targetaccountconfigurations.GetTargetAccountConfigurationError](src/resources/targetaccountconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetaccountconfigurations.getTargetAccountConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTargetAccountConfigurationResponse, Targetaccountconfigurations.GetTargetAccountConfigurationError&gt;</code>, with `result.value` of type <code>[GetTargetAccountConfigurationResponse](src/models/get-target-account-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExperimentTargetAccountConfigurations(request: Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListExperimentTargetAccountConfigurationsResponse, Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the target account configurations of the specified experiment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetaccountconfigurations.listExperimentTargetAccountConfigurations({
    experimentId: "some example string",
  });
  // TODO: Handle 'response' of type ListExperimentTargetAccountConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetaccountconfigurations
  .listExperimentTargetAccountConfigurations({ experimentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListExperimentTargetAccountConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>experimentId</code> | <code>string</code> | The ID of the experiment. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetaccountconfigurations.listExperimentTargetAccountConfigurations(request)`

- **OnSuccess**: <code>[ListExperimentTargetAccountConfigurationsResponse](src/models/list-experiment-target-account-configurations-response.ts)</code>
- **OnError**: throws <code>[Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError](src/resources/targetaccountconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetaccountconfigurations.listExperimentTargetAccountConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListExperimentTargetAccountConfigurationsResponse, Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError&gt;</code>, with `result.value` of type <code>[ListExperimentTargetAccountConfigurationsResponse](src/models/list-experiment-target-account-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTargetAccountConfigurations(request: Targetaccountconfigurations.ListTargetAccountConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListTargetAccountConfigurationsResponse, Targetaccountconfigurations.ListTargetAccountConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the target account configurations of the specified experiment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetaccountconfigurations.listTargetAccountConfigurations({
    experimentTemplateId: "some example string",
  });
  // TODO: Handle 'response' of type ListTargetAccountConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Targetaccountconfigurations.ListTargetAccountConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetaccountconfigurations
  .listTargetAccountConfigurations({ experimentTemplateId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTargetAccountConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>experimentTemplateId</code> | <code>string</code> | The ID of the experiment template. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned nextToken value. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetaccountconfigurations.listTargetAccountConfigurations(request)`

- **OnSuccess**: <code>[ListTargetAccountConfigurationsResponse](src/models/list-target-account-configurations-response.ts)</code>
- **OnError**: throws <code>[Targetaccountconfigurations.ListTargetAccountConfigurationsError](src/resources/targetaccountconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetaccountconfigurations.listTargetAccountConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTargetAccountConfigurationsResponse, Targetaccountconfigurations.ListTargetAccountConfigurationsError&gt;</code>, with `result.value` of type <code>[ListTargetAccountConfigurationsResponse](src/models/list-target-account-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTargetAccountConfiguration(request: Targetaccountconfigurations.UpdateTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateTargetAccountConfigurationResponse, Targetaccountconfigurations.UpdateTargetAccountConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the target account configuration for the specified experiment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.targetaccountconfigurations.updateTargetAccountConfiguration({
    experimentTemplateId: "some example string",
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateTargetAccountConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Targetaccountconfigurations.UpdateTargetAccountConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetaccountconfigurations
  .updateTargetAccountConfiguration({
    experimentTemplateId: "some example string",
    accountId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateTargetAccountConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>experimentTemplateId</code> | <code>string</code> | The ID of the experiment template. |
| <code>accountId</code> | <code>string</code> | The Amazon Web Services account ID of the target account. |
| <code>body?</code> | <code>[ExperimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfiguration](src/models/experiment-templates-target-account-configurations-request-update-target-account-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetaccountconfigurations.updateTargetAccountConfiguration(request)`

- **OnSuccess**: <code>[UpdateTargetAccountConfigurationResponse](src/models/update-target-account-configuration-response.ts)</code>
- **OnError**: throws <code>[Targetaccountconfigurations.UpdateTargetAccountConfigurationError](src/resources/targetaccountconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetaccountconfigurations.updateTargetAccountConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateTargetAccountConfigurationResponse, Targetaccountconfigurations.UpdateTargetAccountConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateTargetAccountConfigurationResponse](src/models/update-target-account-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonFaultInjectionSimulatorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

