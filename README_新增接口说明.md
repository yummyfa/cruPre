# 新增接口使用说明

## 接口功能

根据大赛 ID 抓取比赛数据并保存到 match 表

## 接口信息

### 后端接口

**URL**: `POST /worldCup/capture/{warId}`

**描述**: 根据指定的大赛 ID，从配置的 URL 抓取比赛数据，并自动保存到 match 表中

**参数**:
- `warId` (路径参数): 大赛 ID，必填

**返回示例**:
```json
{
  "success": true,
  "message": "成功抓取 世界杯 比赛数据：新增 48 条，跳过 12 条重复数据",
  "data": "成功抓取 世界杯 比赛数据：新增 48 条，跳过 12 条重复数据"
}
```

### 前端使用

在"系统管理 -> 大赛配置"页面中，每个大赛记录都有一个"抓取比赛"按钮，点击即可触发抓取。

## 实现逻辑

1. **查询大赛信息**: 根据 warId 查询大赛配置信息（包括名称、URL 等）
2. **验证配置**: 检查 URL 是否已配置
3. **抓取数据**: 从配置的 URL 抓取比赛数据
4. **解析数据**: 解析比赛时间、主队、客队、比分、半场比分、让球数等信息
5. **去重保存**: 
   - 通过"比赛时间 + 主队 + 客队"判断是否重复
   - 如果比赛不存在，则新增
   - 如果比赛已存在，则跳过（不更新）
6. **返回结果**: 返回新增数量和跳过数量

## 数据去重策略

使用 `matchService.selectByTimeAndTeam()` 方法检查比赛是否已存在：

```java
Match existingMatch = matchService.selectByTimeAndTeam(
    match.getBjTime(), match.getNationOne(), match.getNationTwo()
);

if (existingMatch == null) {
    // 新增比赛
    matchService.saveMatch(match);
    matchCount++;
} else {
    // 跳过重复数据
    duplicateCount++;
}
```

## 使用场景

1. **首次导入数据**: 新添加一个大赛（如欧冠、欧洲杯），点击"抓取比赛"批量导入赛程
2. **补充数据**: 定期抓取更新，系统会自动跳过已存在的比赛
3. **多大赛管理**: 可以同时管理多个大赛（世界杯、欧冠、欧洲杯等），分别抓取各自数据

## 注意事项

1. **URL 配置**: 必须先在大赛配置中设置正确的抓取 URL
2. **网页结构**: 目标网页必须符合预期的 HTML 结构（包含 `.cup` 类、`ul` 标签等）
3. **去重逻辑**: 只检查"时间 + 主队 + 客队"，如果这些信息有细微差异会被认为是不同比赛
4. **事务支持**: 整个抓取过程在事务中执行，失败会自动回滚

## 测试步骤

1. 启动后端项目（端口 8068）
2. 启动前端项目
3. 进入"系统管理 -> 大赛配置"页面
4. 添加或编辑一个大赛，配置正确的 URL
5. 点击"抓取比赛"按钮
6. 查看返回结果和数据库中的 match 表

## 示例数据

假设数据库中有以下大赛配置：

| warId | name | url |
|-------|------|-----|
| 1 | 世界杯 | https://liansai.500.com/zuqiu-6268/ |
| 2 | 欧冠 | https://liansai.500.com/zuqiu-xxxx/ |
| 3 | 欧洲杯 | https://liansai.500.com/zuqiu-xxxx/ |

点击世界杯的"抓取比赛"按钮后：
- 系统会访问配置的世界杯 URL
- 解析所有比赛数据
- 保存到 match 表，warName 格式为"世界杯 - 分组赛"、"世界杯 - 十六强"等
- 重复的比赛自动跳过

## 相关代码文件

- **Controller**: `WorldCupController.java` - 添加 `captureMatchesByWarId()` 接口
- **Service**: `WorldCupService.java` - 添加接口声明
- **ServiceImpl**: `WorldCupServiceImpl.java` - 实现抓取逻辑
- **前端页面**: `src/views/System/WarInfo.vue` - 添加抓取按钮和调用逻辑
