import { Component } from 'react';

// Class component sederhana untuk menampilkan salam.
class Greeting extends Component {
  render() {
    const { pesan = 'Halo, peserta!' } = this.props;
    return <p className="salam">{pesan}</p>;
  }
}

export default Greeting;
