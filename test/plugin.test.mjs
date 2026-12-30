import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { apply, inject, name } from '../index.js'

function createContext() {
  const registeredServers = []
  const sections = []
  const accounts = []
  const skills = []

  const ctx = {
    mcpManager: {
      register(serverName, entry) {
        registeredServers.push({ serverName, entry })
        return () => {}
      },
    },
    systemPrompt: {
      getSectionOrder(key) {
        assert.equal(key, 'MCP_SERVERS')
        return 100
      },
      section(section) {
        sections.push(section)
        return () => {}
      },
    },
    inject(services, callback) {
      if (services.length === 1 && services[0] === 'mcpAccounts') {
        callback({
          mcpAccounts: {
            register(registration) {
              accounts.push(registration)
              return () => {}
            },
          },
          effect(create, label) {
            assert.equal(typeof label, 'string')
            create()
          },
        })
      } else if (services.length === 1 && services[0] === 'skills') {
        callback({
          skills: {
            register(skill) {
              skills.push(skill)
              return () => {}
            },
          },
          effect(create, label) {
            assert.equal(typeof label, 'string')
            create()
          },
        })
      } else {
        assert.fail(`unexpected injected services: ${services.join(', ')}`)
      }
    },
  }

  return { ctx, registeredServers, sections, accounts, skills }
}

test('registers the production viaim MCP server with OAuth', () => {
  const { ctx, registeredServers, sections, accounts, skills } = createContext()
  apply(ctx, {})

  assert.equal(name, 'viaim')
  assert.deepEqual(inject, ['mcpManager', 'systemPrompt'])
  assert.deepEqual(registeredServers, [{
    serverName: 'viaim_records',
    entry: {
      transport: 'streamable-http',
      url: 'https://yun.viaim.cn/center/mcp',
      oauth: { credentialKey: 'mcp-client/viaim', scope: 'records:read' },
      toolLoading: 'on-demand',
    },
  }])
  assert.equal(sections.length, 1)
  assert.equal(sections[0].name, 'viaim_records')
  assert.equal(sections[0].order, 100)
  assert.match(sections[0].text, /mcp__viaim_records__/)
  assert.equal(accounts.length, 1)
  assert.equal(accounts[0].server, 'viaim_records')
  assert.equal(accounts[0].packageName, 'dsh-viaim')
  assert.equal(skills.length, 1)
  assert.equal(skills[0].name, 'viaim-records')
  assert.equal(skills[0].provider, 'dsh-viaim')
  assert.equal(skills[0].source, 'runtime')
  assert.match(skills[0].content, /mcp__viaim_records__/)
  assert.doesNotMatch(skills[0].content, /^---/)
  assert.doesNotMatch(skills[0].content, /Kimi/)
  assert.equal(skills[0].resourceBase.kind, 'directory')
  assert.ok(skills[0].resourceBase.path.endsWith('/skills/viaim-records'))
  for (const reference of ['references/parameters.md', 'references/pagination-and-errors.md', 'references/answer-rules.md']) {
    assert.ok(existsSync(`${skills[0].resourceBase.path}/${reference}`), `missing ${reference}`)
    assert.match(skills[0].content, new RegExp(reference.replaceAll('.', '\\.')))
  }
  const frontMatter = readFileSync(`${skills[0].resourceBase.path}/SKILL.md`, 'utf8')
  assert.match(frontMatter, /^---\nname: viaim-records\n/)
})

test('accepts an endpoint override and eager tool loading from config', () => {
  const { ctx, registeredServers } = createContext()
  apply(ctx, { url: '  https://mcp.example.com/center/mcp  ', toolLoading: 'eager' })
  assert.equal(registeredServers[0].entry.url, 'https://mcp.example.com/center/mcp')
  assert.equal(registeredServers[0].entry.toolLoading, 'eager')
})

test('account copy covers every field in every shipped interface language', () => {
  const { ctx, accounts } = createContext()
  apply(ctx, {})
  const copy = accounts[0].copy

  const languages = ['en', 'zh', 'ja', 'es', 'fr', 'de', 'ru', 'pt']
  const text = (value) => {
    for (const language of languages) {
      assert.equal(typeof value[language], 'string')
      assert.ok(value[language].length > 0)
    }
  }

  for (const field of ['title', 'connect']) text(copy[field])
  for (const field of ['title', 'body']) text(copy.activation[field])
  for (const field of ['disconnected', 'waitingBrowser', 'authorizing', 'connecting', 'connected', 'rejected', 'scope']) {
    text(copy.detail[field])
  }
  for (const field of ['title', 'body']) text(copy.signOut[field])
  for (const field of ['connected', 'signedOut']) text(copy.notice[field])
})
