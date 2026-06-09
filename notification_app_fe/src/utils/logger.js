import axios from 'axios'

export default async function logAction(token, packageName, message) {
  try {
    await axios.post(
      'https://20.244.56.144/evaluation-service/logs',
      {
        stack: 'frontend',
        level: 'info',
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
  } catch (err) {
    console.log(err)
  }
}
