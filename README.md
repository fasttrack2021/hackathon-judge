# 🏆 Hackathon AI Judge Admin System

一个全功能的黑客马拉松评审管理系统，包含React前端和Java Spring Boot后端。

## 📋 功能特性

### 用户角色
- **委员会成员 (Committee Member)**: 管理整个比赛，包括团队管理、评委分配、分数管理
- **评委 (Judge)**: 评分团队，查看分配的团队
- **团队负责人 (Team Leader)**: 管理团队信息，查看团队状态

### 核心功能
- 🔐 JWT身份验证和基于角色的访问控制
- 📊 角色特定的仪表板
- 👥 用户管理系统
- 🏆 比赛管理
- ⭐ 团队评分系统
- 📱 响应式设计

## 🛠️ 技术栈

### 前端
- React 18
- React Router DOM
- Axios (HTTP客户端)
- CSS3 (响应式设计)

### 后端
- Java 17+
- Spring Boot 3.x
- Spring Security
- Spring Data JPA
- JWT (JSON Web Tokens)
- MySQL 8.0+
- Maven

## 📁 项目结构

```
hackathon-judge/
├── backend/                 # Spring Boot后端
│   ├── src/main/java/
│   │   └── com/hackathon/judgeadmin/
│   │       ├── config/      # 配置类
│   │       ├── controller/  # REST控制器
│   │       ├── entity/      # JPA实体
│   │       ├── repository/  # 数据访问层
│   │       ├── service/     # 业务逻辑层
│   │       └── util/        # 工具类
│   ├── src/main/resources/
│   │   └── application.yml  # 应用配置
│   └── pom.xml             # Maven依赖
├── frontend/               # React前端
│   ├── public/
│   ├── src/
│   │   ├── components/     # React组件
│   │   ├── App.js         # 主应用组件
│   │   ├── App.css        # 主样式
│   │   └── index.js       # 入口文件
│   └── package.json       # NPM依赖
└── README.md              # 项目文档
```

## 🚀 快速开始

### 前置要求
- Node.js 16+ 和 npm
- Java 17+
- Maven 3.6+
- MySQL 8.0+

### 1. 克隆项目
```bash
git clone <repository-url>
cd hackathon-judge
```

### 2. 数据库设置
1. 创建MySQL数据库:
```sql
CREATE DATABASE hackathon_judge_db;
```

2. 更新 `backend/src/main/resources/application.yml` 中的数据库配置:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/hackathon_judge_db
    username: your_username
    password: your_password
```

### 3. 启动后端服务
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

后端服务将在 `http://localhost:8080` 启动

### 4. 启动前端服务
```bash
cd frontend
npm install
npm start
```

前端应用将在 `http://localhost:3000` 启动

## 👤 演示账户

系统会自动创建以下演示账户:

| 角色 | 用户名 | 密码 | 描述 |
|------|--------|------|------|
| 委员会成员 | admin | admin123 | 管理员账户 |
| 评委 | judge1 | judge123 | 评委账户1 |
| 评委 | judge2 | judge123 | 评委账户2 |
| 团队负责人 | team1 | team123 | 团队负责人1 |
| 团队负责人 | team2 | team123 | 团队负责人2 |
| 团队负责人 | team3 | team123 | 团队负责人3 |

## 🎯 使用指南

### 委员会成员功能
- **比赛仪表板**: 查看整体比赛统计和进度
- **管理团队**: 查看、编辑和管理所有注册团队
- **分配评委**: 为团队分配评委，管理评审任务
- **分数管理**: 管理评分标准和结果

### 评委功能
- **评分团队**: 根据评判标准为分配的团队评分
- **查看我的团队**: 查看所有分配给自己的团队

### 团队负责人功能
- **我的团队状态**: 查看团队当前状态和评分进度
- **维护我的团队**: 更新团队信息和项目详情

## 🔧 开发说明

### API端点
- 认证: `POST /api/auth/login`
- 用户管理: `/api/users/*`
- 团队管理: `/api/teams/*`
- 评分管理: `/api/scores/*`
- 比赛管理: `/api/competitions/*`

### 安全配置
- JWT令牌有效期: 24小时
- 基于角色的访问控制
- 密码使用BCrypt加密

## 🐛 故障排除

### 常见问题
1. **数据库连接失败**: 检查MySQL服务是否运行，数据库配置是否正确
2. **前端代理错误**: 确保后端服务在8080端口运行
3. **JWT令牌过期**: 重新登录获取新令牌

### 日志查看
- 后端日志: 控制台输出
- 前端日志: 浏览器开发者工具控制台

## 📝 许可证

本项目仅用于学习和演示目的。

## 🤝 贡献

欢迎提交Issue和Pull Request来改进项目。

## 📞 支持

如有问题，请联系项目维护者或查看项目文档。