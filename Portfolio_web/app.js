
function MyForm()
{
  return(
    <Form>
        <Form.Group className="mb-3" controlId="FormBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email"/>
          <Form.Text className="text-muted">Email is protected</Form.Text>
        </Form.Group>
        
        <Form.Group className="mb-3" controlId="FormBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password"/>
        </Form.Group>

        <Button variant="primary" type="submit">Submit</Button>
    </Form>
  );
}
 
export default MyForm;
