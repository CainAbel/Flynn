"""Public examples drawn from Zhejiang FTU's 2024-01-17 guide (links.json: unionflow)."""
from html import escape

# The last line in each case illustrates a product decision, not a policy quotation.
cases = (
    ('会员信息匹配', '登录所在工会', '已匹配',
     '职工已经入会，社保信息能匹配到所在工会，可以直接以会员身份登录。',
     '会员身份决定能进入哪个组织。谁可以审批业务，还要单独核对岗位权限。'),
    ('查不到单位工会', '暂时加入虚拟工会', '暂存',
     '能查到社保，没查到单位工会信息。职工暂时成为虚拟工会会员，可联系工会反馈单位建会情况。',
     '保留临时归属，把“单位工会待确认”和“职工资料待补”分开处理。'),
    ('没有社保信息', '补充资料，提交审核', '待审核',
     '职工需按提示补充会员信息并提交。审核通过后，才能加入对应工会。',
     '提交后显示待审核，让职工知道当前进度，也避免把提交成功统计成入会成功。'),
    ('显示的工会有误', '申请转会', '需转会',
     '职工实际属于甲工会，系统却显示乙工会。此时需要提交转会申请。',
     '我会在转会生效时同时检查新旧两端的权限，避免还能看到原组织的业务数据。'),
)
icons = (
    'M7 16l6 6L26 9',
    'M4 24h24M7 24V12l9-6 9 6v12M13 24v-8h6v8',
    'M8 6h16v22H8zM12 6V4h8v2M12 13h8m-8 5h5m-5 5h7',
    'M4 23V11l6-5 6 5v12zm12-6 6-6 6 6v9H16z',
)

def render():
    controls = []
    panels = []
    for i, ((label, title, stamp, explanation, decision), icon) in enumerate(zip(cases, icons), 1):
        controls.append(f"""<button type="button" aria-pressed="{'true' if i == 1 else 'false'}" aria-controls="member-result-{i}"><span aria-hidden="true">{i:02}</span>{escape(label)}</button>""")
        panels.append(f"""<div class="union-slip" id="member-result-{i}">
          <span class="union-mark" aria-hidden="true">
           <svg viewBox="0 0 32 32" height="30" width="30" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="{icon}"/></svg>
           {escape(stamp)}
          </span>
          <small>办理路径 · {escape(label)}</small>
          <h4>{escape(title)}</h4>
          <p>{escape(explanation)}</p>
          <p class="union-check"><b>我的设计判断</b>{escape(decision)}</p>
        </div>""")
    return f"""<div id="membership" class="union-demo" role="region" aria-labelledby="member-title">
      <div class="union-pick">
        <small>入会情境演示 · 不提交申请</small>
        <h3 id="member-title">同样是入会，为什么有人要等审核？</h3>
        <div class="union-list" role="group" aria-label="选择职工的情况" hidden>{''.join(controls)}</div>
      </div>
      <div class="union-results" aria-live="polite" aria-atomic="true">{''.join(panels)}</div>
    </div>"""
